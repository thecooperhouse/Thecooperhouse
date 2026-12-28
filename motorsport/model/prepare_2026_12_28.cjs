const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');

const root = path.resolve(__dirname, '..');
const pagePath = path.join(root, 'index.html');
const priorPath = path.join(__dirname, 'inputs-2026-12-21.json');
const outputPath = path.join(__dirname, 'inputs-2026-12-28.json');
const archivePath = path.join(root, 'index-v28-2026-12-28-before-maintenance.html');
const sha256 = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const input = JSON.parse(fs.readFileSync(priorPath, 'utf8'));

input.checked_at = '2026-12-28';
input.model_version = 'weekend-bootstrap-1.0.12';
input.check_scope = 'Official FIA final championship points and post-season decision documents, final MotoGP standings and Valencia classifications, completed 2026 calendars, confirmed 2027 team and rider announcements, individual photo licences and current official news. The FIA web classifications page was also checked but was not used because it still omitted Abu Dhabi; the final FIA championship-points document remains authoritative.';

const f1Final = input.f1.rounds.find(round => round.round === 23);
assert(f1Final, 'Missing Abu Dhabi round');
f1Final.race.source_checked_at = '2026-12-28';
f1Final.qualifying.source_checked_at = '2026-12-28';

const motoFinal = input.moto.rounds.find(round => round.round === 22);
assert(motoFinal, 'Missing Valencia round');
motoFinal.sprint.source_checked_at = '2026-12-28';
motoFinal.race.source_checked_at = '2026-12-28';

input.entry_assumptions = 'Both 2026 championship seasons are complete, so no future entry assumptions affect this calculation. Final Formula 1 order and standings remain the FIA-published position after the non-appealable Right of Review decision. Final MotoGP standings remain the organiser-published position rechecked on 28 December. Confirmed 2027 line-up changes are news only and do not alter the completed 2026 model.';
input.entry_sources = [
  'https://www.formula1.com/en/racing/2026',
  'https://www.motogp.com/en/calendar/2026',
  'https://api.fia.com/system/files/decision-document/2026_abu_dhabi_grand_prix_-_championship_points.pdf',
  'https://www.fia.com/system/files/documents/doc_67_-_2026_abu_dhai_grand_prix_-_decision_-_mclaren_right_of_review_document_62.pdf',
  'https://stats.motogp.com/en/world-standing/2026/MotoGP/RidersChampionship'
];
input.current_news_sources = [
  {
    series: 'f1',
    published: '2026-12-23',
    checked_at: '2026-12-28',
    url: 'https://www.formula1.com/en/latest/article/alpine-announce-2027-season-launch-date-as-they-welcome-gucci-as-title-partner.4L2GWWhQCgY6lv0jqrvBZB'
  },
  {
    series: 'moto',
    published: '2026-12-23',
    checked_at: '2026-12-28',
    url: 'https://www.motogp.com/en/news/2026/08/27/guevara-joins-prima-pramac-yamaha-motogp-for-2027'
  }
];
input.photo_sources = [
  {
    series: 'f1',
    checked_at: '2026-12-28',
    creator: 'LG전자 / LGEPR',
    licence: 'Creative Commons Attribution 2.0 Generic (CC BY 2.0)',
    url: 'https://commons.wikimedia.org/wiki/File:Mark_Webber_-_Red_Bull_RB6_-_2010_Singapore_Grand_Prix,_race.jpg'
  },
  {
    series: 'moto',
    checked_at: '2026-12-28',
    creator: 'Box Repsol',
    licence: 'Creative Commons Attribution 2.0 Generic (CC BY 2.0)',
    url: 'https://commons.wikimedia.org/wiki/File:%C3%81lex_M%C3%A1rquez_2020_Teruel.jpg'
  }
];
input.viewing_times.conversion_note = 'Both 2026 championship seasons are complete, so there is no remaining session to convert to Australia/Brisbane. Official 2027 announcements are reported as next-season news and do not alter the completed 2026 calendar.';

const pageBytes = fs.readFileSync(pagePath);
assert.equal(sha256(pageBytes), 'd633b235a71da54692f553f37ab4b003c330809becc61ce7c3846535ca098c85', 'Unexpected pre-maintenance page');
assert(!fs.existsSync(outputPath), 'Refusing to overwrite dated model input');
assert(!fs.existsSync(archivePath), 'Refusing to overwrite exact prior-page archive');
fs.copyFileSync(pagePath, archivePath);
fs.writeFileSync(outputPath, JSON.stringify(input, null, 2) + '\n');
console.log(`Wrote ${outputPath}`);
console.log(`Archived ${archivePath} (${sha256(fs.readFileSync(archivePath))})`);
