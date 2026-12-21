const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');

const root = path.resolve(__dirname, '..');
const pagePath = path.join(root, 'index.html');
const priorPath = path.join(__dirname, 'inputs-2026-12-14.json');
const outputPath = path.join(__dirname, 'inputs-2026-12-21.json');
const archivePath = path.join(root, 'index-v27-2026-12-21-before-maintenance.html');
const sha256 = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const input = JSON.parse(fs.readFileSync(priorPath, 'utf8'));

input.checked_at = '2026-12-21';
input.model_version = 'weekend-bootstrap-1.0.11';
input.check_scope = 'Official FIA final championship points and post-season decision documents, final MotoGP standings and Valencia classifications, completed 2026 calendars, confirmed 2027 team and rider announcements, individual photo licences and current official news.';

const f1Final = input.f1.rounds.find(round => round.round === 23);
assert(f1Final, 'Missing Abu Dhabi round');
f1Final.race.source_checked_at = '2026-12-21';
f1Final.qualifying.source_checked_at = '2026-12-21';

const motoFinal = input.moto.rounds.find(round => round.round === 22);
assert(motoFinal, 'Missing Valencia round');
motoFinal.sprint.source_checked_at = '2026-12-21';
motoFinal.race.source_checked_at = '2026-12-21';

input.entry_assumptions = 'Both 2026 championship seasons are complete, so no future entry assumptions affect this calculation. Final Formula 1 order and standings remain the FIA-published position after the non-appealable Right of Review decision. Final MotoGP standings remain the organiser-published position rechecked on 21 December. Confirmed 2027 line-up changes are news only and do not alter the completed 2026 model.';
input.entry_sources = [
  'https://www.formula1.com/en/racing/2026',
  'https://www.motogp.com/en/calendar/2026',
  'https://api.fia.com/system/files/decision-document/2026_abu_dhabi_grand_prix_-_championship_points.pdf',
  'https://www.fia.com/system/files/documents/doc_67_-_2026_abu_dhai_grand_prix_-_decision_-_mclaren_right_of_review_document_62.pdf',
  'https://stats.motogp.com/en/world-standing/2026/MotoGP/RidersChampionship'
];
input.viewing_times.conversion_note = 'Both 2026 championship seasons are complete, so there is no remaining session to convert to Australia/Brisbane. Official 2027 announcements are reported as next-season news and do not alter the completed 2026 calendar.';

const pageBytes = fs.readFileSync(pagePath);
assert.equal(sha256(pageBytes), '7c148ff89dee67581d44393468c03c6b11249e9990d12fbe3d1750f19174aea9', 'Unexpected pre-maintenance page');
assert(!fs.existsSync(outputPath), 'Refusing to overwrite dated model input');
assert(!fs.existsSync(archivePath), 'Refusing to overwrite exact prior-page archive');
fs.copyFileSync(pagePath, archivePath);
fs.writeFileSync(outputPath, JSON.stringify(input, null, 2) + '\n');
console.log(`Wrote ${outputPath}`);
console.log(`Archived ${archivePath} (${sha256(fs.readFileSync(archivePath))})`);
