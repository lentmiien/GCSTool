const { fail } = require('./japanPostCsv');

// Storefront method numbers. Surface small packet has no storefront code.
const methodNumbers = {
  ems: 1, salSmallPacket: 2, salSmallPacketUnregistered: 3, salParcel: 5,
  airParcel: 6, airSmallPacketUnregistered: 11, airSmallPacket: 17, DHL: 19,
  AIT: 20, surfaceParcel: 21, ECMS: 22, ePacket: 23,
};

function isJapan(row) {
  if (row.mapping) return row.mapping.jpCode === 'JP';
  return [row.countryName, row.internal?.countryName, row.internal?.countryNameJ]
    .some(name => /^(japan|日本|日本国)$/i.test(name?.trim()));
}

function blockedMethodsCsv(rows) {
  const seen = new Set();
  return rows.map(row => {
    if (!/^0*\d{1,3}$/.test(row.countryCode)) fail(`Cannot export internal code ${row.countryCode} as three digits.`);
    const code = String(Number(row.countryCode)).padStart(3, '0');
    if (seen.has(code)) fail(`More than one selected country has export code ${code}.`);
    seen.add(code);
    const name = row.internal?.countryNameJ?.trim() || row.japanPost?.data['国名（日本語）']?.trim() || row.countryName;
    const blocked = row.methods.filter(method => method.value === false && methodNumbers[method.key])
      .map(method => methodNumbers[method.key]);
    if (!isJapan(row)) blocked.push(4);
    blocked.sort((a, b) => a - b);
    return [code, name, blocked.join(',')].map(field => '"' + field.replace(/\r\n?/g, '\n').replace(/"/g, '""') + '"').join(',');
  }).join('\n');
}

module.exports = { blockedMethodsCsv };
