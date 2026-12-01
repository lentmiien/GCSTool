const { sources, changes, resolveCountry } = require('./countryManager');

const week = 7 * 24 * 60 * 60 * 1000;

function recentMatrixUpdates(records, jpHistory, end) {
  const updates = new Map();
  if (!records.length) return updates;

  // Seed from the last known state before the window. The initial manager
  // baseline records existing countries and is never itself an update.
  const baseline = new Date(records[0].recordedAt).getTime();
  const start = end.getTime() - week;
  let state = Object.fromEntries(sources.map(source => [source, []]));
  const jp = new Map();
  const timeline = new Map();
  function collect(time, record, manager) {
    if (time > end.getTime()) return;
    if (time < start || time <= baseline) {
      if (manager) state[record.source] = record.data;
      else jp.set(record.countryCode, record);
      return;
    }
    if (!timeline.has(time)) timeline.set(time, { manager: [], post: [] });
    timeline.get(time)[manager ? 'manager' : 'post'].push(record);
  }
  for (const record of records) collect(new Date(record.recordedAt).getTime(), record, true);
  for (const record of jpHistory) collect(new Date(record.detectedAt).getTime(), record, false);

  for (const [time, event] of [...timeline].sort(([a], [b]) => a - b)) {
    const affected = new Set();
    const next = { ...state };
    for (const record of event.manager) {
      for (const change of changes(next[record.source], record.data)) affected.add(change.countryCode);
      next[record.source] = record.data;
    }
    const previousPost = [...jp.values()];
    if (event.post.length) {
      const changedCodes = new Set(event.post.map(record => record.countryCode));
      for (const mapping of next.mappings) {
        if (changedCodes.has(mapping.jpCode)) affected.add(mapping.countryCode);
      }
      for (const record of event.post) jp.set(record.countryCode, record);
    }
    const currentPost = event.post.length ? [...jp.values()] : previousPost;
    for (const code of affected) {
      const website = next.website.find(row => row.countryCode === code);
      if (!website) {
        updates.delete(code);
        continue;
      }
      const oldWebsite = state.website.find(row => row.countryCode === code);
      const before = oldWebsite && resolveCountry(oldWebsite, state, previousPost);
      const after = resolveCountry(website, next, currentPost);
      const cells = updates.get(code) || new Map();
      if (!before) cells.set('countryCode', time);
      if (!before || before.countryName !== after.countryName) cells.set('countryName', time);
      if (!before || before.mapping?.jpCode !== after.mapping?.jpCode) cells.set('jpCode', time);
      after.methods.forEach((method, index) => {
        const old = before && before.methods[index];
        if (!old || old.value !== method.value || old.exception?.reason !== method.exception?.reason) cells.set(method.key, time);
      });
      if (cells.size) updates.set(code, cells);
    }
    state = next;
  }
  return updates;
}

module.exports = { recentMatrixUpdates };
