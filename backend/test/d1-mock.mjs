// ماک سبک D1 برای تست محلی — فقط الگوهای SQL استفاده‌شده در دو ورکر را پشتیبانی می‌کند:
// INSERT INTO / INSERT OR REPLACE INTO / UPDATE ... WHERE col = ? / DELETE ... WHERE col = ?
// SELECT COUNT(*) AS c / SELECT * / SELECT col FROM t [WHERE ...] [ORDER BY ...] [LIMIT ? OFFSET ?]
// شرایط WHERE: col = ? ، col >= ? ، گروه (col LIKE ? OR col LIKE ? ...) با AND به هم وصل می‌شوند.

export class MockD1 {
  constructor() {
    this.tables = { service_requests: [], kb_store: [], chat_logs: [] };
  }
  prepare(sql) {
    return new Statement(this, sql.replace(/\s+/g, ' ').trim());
  }
}

class Statement {
  constructor(db, sql) {
    this.db = db;
    this.sql = sql;
    this.binds = [];
  }
  bind(...args) {
    this.binds = args;
    return this;
  }
  async run() {
    return this.execute();
  }
  async all() {
    return { results: this.select() };
  }
  async first() {
    const rows = this.select();
    return rows.length ? rows[0] : null;
  }

  execute() {
    const { sql, binds } = this;
    let m;
    if ((m = sql.match(/^INSERT( OR REPLACE)? INTO (\w+) \(([^)]+)\) VALUES \(([^)]+)\)$/i))) {
      const [, orReplace, table, colsRaw] = m;
      const cols = colsRaw.split(',').map(s => s.trim());
      const row = {};
      cols.forEach((c, i) => { row[c] = binds[i] ?? null; });
      const rows = this.db.tables[table] || (this.db.tables[table] = []);
      if (table === 'service_requests' && rows.some(r => r.code === row.code)) {
        throw new Error('UNIQUE constraint failed: service_requests.code');
      }
      if (orReplace) {
        const idx = rows.findIndex(r => r.id === row.id);
        if (idx >= 0) rows.splice(idx, 1);
      }
      rows.push(row);
      return { success: true, meta: { changes: 1, last_row_id: rows.length } };
    }
    if ((m = sql.match(/^UPDATE (\w+) SET (\w+) = \? WHERE (\w+) = \?$/i))) {
      const [, table, setCol, whereCol] = m;
      let changes = 0;
      for (const r of this.db.tables[table] || []) {
        if (r[whereCol] === binds[1]) { r[setCol] = binds[0]; changes++; }
      }
      return { success: true, meta: { changes } };
    }
    if ((m = sql.match(/^DELETE FROM (\w+) WHERE (\w+) = \?$/i))) {
      const [, table, whereCol] = m;
      const rows = this.db.tables[table] || [];
      const before = rows.length;
      this.db.tables[table] = rows.filter(r => r[whereCol] !== binds[0]);
      return { success: true, meta: { changes: before - this.db.tables[table].length } };
    }
    throw new Error('MockD1: unsupported SQL: ' + sql);
  }

  select() {
    const { sql, binds } = this;
    const m = sql.match(/^SELECT (.+?) FROM (\w+)(?: WHERE (.+?))?(?: ORDER BY (\w+) (ASC|DESC))?(?: LIMIT \? OFFSET \?)?$/i);
    if (!m) throw new Error('MockD1: unsupported SELECT: ' + sql);
    const [, colsRaw, table, whereRaw, orderCol, orderDir] = m;
    let bindIdx = 0;
    const conditions = whereRaw ? splitTopLevelAnd(whereRaw).map(cond => parseCondition(cond)) : [];
    let rows = [...(this.db.tables[table] || [])];
    for (const cond of conditions) {
      if (cond.type === 'eq') {
        const v = binds[bindIdx++];
        rows = rows.filter(r => r[cond.col] === v);
      } else if (cond.type === 'gte') {
        const v = binds[bindIdx++];
        rows = rows.filter(r => String(r[cond.col]) >= String(v));
      } else if (cond.type === 'likeOr') {
        const vals = cond.cols.map(() => binds[bindIdx++]);
        rows = rows.filter(r => cond.cols.some((c, i) => likeMatch(r[c], vals[i])));
      }
    }
    if (/^COUNT\(\*\) AS c$/i.test(colsRaw.trim())) return [{ c: rows.length }];
    if (orderCol) {
      rows.sort((a, b) => String(a[orderCol]) < String(b[orderCol]) ? -1 : String(a[orderCol]) > String(b[orderCol]) ? 1 : 0);
      if (/DESC/i.test(orderDir)) rows.reverse();
    }
    if (/LIMIT \? OFFSET \?$/i.test(sql)) {
      const limit = binds[bindIdx++];
      const offset = binds[bindIdx++];
      rows = rows.slice(offset, offset + limit);
    }
    const cols = colsRaw.trim();
    if (cols === '*') return rows.map(r => ({ ...r }));
    const wanted = cols.split(',').map(s => s.trim());
    return rows.map(r => Object.fromEntries(wanted.map(c => [c, r[c] ?? null])));
  }
}

function splitTopLevelAnd(where) {
  const parts = [];
  let depth = 0;
  let cur = '';
  for (let i = 0; i < where.length; i++) {
    const ch = where[i];
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (depth === 0 && where.slice(i, i + 5) === ' AND ') {
      parts.push(cur.trim());
      cur = '';
      i += 4;
      continue;
    }
    cur += ch;
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

function parseCondition(cond) {
  let m;
  if ((m = cond.match(/^\((.+)\)$/))) {
    const cols = m[1].split(' OR ').map(part => {
      const lm = part.trim().match(/^(\w+) LIKE \?$/i);
      if (!lm) throw new Error('MockD1: unsupported LIKE condition: ' + part);
      return lm[1];
    });
    return { type: 'likeOr', cols };
  }
  if ((m = cond.match(/^(\w+) >= \?$/))) return { type: 'gte', col: m[1] };
  if ((m = cond.match(/^(\w+) = \?$/))) return { type: 'eq', col: m[1] };
  throw new Error('MockD1: unsupported condition: ' + cond);
}

function likeMatch(value, pattern) {
  const v = String(value ?? '').toLowerCase();
  const p = String(pattern ?? '').toLowerCase();
  const core = p.replace(/^%/, '').replace(/%$/, '');
  return v.includes(core);
}
