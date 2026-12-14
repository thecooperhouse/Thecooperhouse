const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');

const root = path.resolve(__dirname, '..');
const pagePath = path.join(root, 'index.html');
const priorPath = path.join(__dirname, 'inputs-2026-12-07.json');
const outputPath = path.join(__dirname, 'inputs-2026-12-14.json');
const archivePath = path.join(root, 'index-v26-2026-12-14-before-maintenance.html');
const sha256 = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const input = JSON.parse(fs.readFileSync(priorPath, 'utf8'));

input.checked_at = '2026-12-14';
input.model_version = 'weekend-bootstrap-1.0.10';
input.check_scope = 'Official FIA Abu Dhabi final classification and championship-points sheets, the 12 December non-appealable Right of Review decision, final MotoGP standings and Valencia classifications, completed 2026 calendars, individual photo licences and current official news.';

const f1Final = input.f1.rounds.find(round => round.round === 23);
assert(f1Final, 'Missing Abu Dhabi round');
f1Final.race.source_checked_at = '2026-12-14';
f1Final.race.notes = 'FIA final classification published 6 December. Lawson received five seconds for track limits and Norris five seconds for leaving the track and gaining a lasting advantage. McLaren withdrew its initial notice of intention to appeal. Its later Right of Review petition was rejected in Stewards’ Document 67 on 12 December; that decision is not appealable, so the published classification and championship points are unchanged.';
f1Final.qualifying.source_checked_at = '2026-12-14';

const motoFinal = input.moto.rounds.find(round => round.round === 22);
assert(motoFinal, 'Missing Valencia round');
motoFinal.sprint.source_checked_at = '2026-12-14';
motoFinal.race.source_checked_at = '2026-12-14';

input.entry_assumptions = 'Both 2026 championship seasons are complete, so no future entry assumptions affect the calculation. Final Formula 1 order and standings are the FIA-published position after Stewards’ Document 67 rejected McLaren’s Right of Review petition; that decision is not appealable. Final MotoGP standings are the organiser-published position rechecked on 14 December.';
input.entry_sources = [
  'https://www.formula1.com/en/racing/2026',
  'https://www.motogp.com/en/calendar/2026',
  'https://www.formula1.com/en/results/2026/races/1302/abu-dhabi/race-result',
  'https://www.fia.com/system/files/documents/doc_67_-_2026_abu_dhai_grand_prix_-_decision_-_mclaren_right_of_review_document_62.pdf'
];
input.standings_source_sha256.moto = '10e262b866a5ad99f105d42da712b3901f55a75971a85445e558f32eb8c356dc';
input.post_season_decisions = [{
  series: 'f1',
  date: '2026-12-12',
  document: 'FIA Stewards’ Document 67 — Decision: Right of Review, McLaren',
  source_url: 'https://www.fia.com/system/files/documents/doc_67_-_2026_abu_dhai_grand_prix_-_decision_-_mclaren_right_of_review_document_62.pdf',
  source_sha256: '092c532daafea6dcfaf48b854d4a347ee215f3c453f90fb8c7f96b450363d3c7',
  outcome: 'Petition rejected; decision not appealable; final classification and championship standings unchanged.'
}];
input.viewing_times.conversion_note = 'Both 2026 championship seasons are complete, so there is no remaining session to convert to Australia/Brisbane. Official 2027 start-time announcements are reported as next-season news and do not alter the completed 2026 calendar.';

const pageBytes = fs.readFileSync(pagePath);
assert.equal(sha256(pageBytes), 'f3225883c2983962927de2a16a585404a54b05baac114c86d2d3d1f9ecdccd9a', 'Unexpected pre-maintenance page');
assert(!fs.existsSync(outputPath), 'Refusing to overwrite dated model input');
assert(!fs.existsSync(archivePath), 'Refusing to overwrite exact prior-page archive');
fs.copyFileSync(pagePath, archivePath);
fs.writeFileSync(outputPath, JSON.stringify(input, null, 2) + '\n');
console.log(`Wrote ${outputPath}`);
console.log(`Archived ${archivePath} (${sha256(fs.readFileSync(archivePath))})`);
