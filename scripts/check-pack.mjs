import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const failures = [];
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8').trim();

function parseCsv(file) {
  const lines = read(file).split(/\r?\n/);
  const parseLine = (line) => {
    const cells = [];
    let value = '';
    let quoted = false;
    for (let i = 0; i < line.length; i += 1) {
      const ch = line[i];
      if (ch === '"' && quoted && line[i + 1] === '"') { value += '"'; i += 1; }
      else if (ch === '"') quoted = !quoted;
      else if (ch === ',' && !quoted) { cells.push(value); value = ''; }
      else value += ch;
    }
    if (quoted) throw new Error(`${file}: unterminated quoted field`);
    cells.push(value);
    return cells;
  };
  const header = parseLine(lines.shift());
  return lines.filter(Boolean).map((line, index) => {
    const cells = parseLine(line);
    if (cells.length !== header.length) throw new Error(`${file}:${index + 2}: expected ${header.length} columns, got ${cells.length}`);
    return Object.fromEntries(header.map((key, i) => [key, cells[i]]));
  });
}

function assert(condition, message) {
  if (!condition) failures.push(message);
}

const adsHeader = 'account_id,campaign_id,campaign_name,date,currency,timezone,spend,leads,impressions,clicks';
const crmHeader = 'lead_id,campaign_id,stage,created_date';
assert(read('demo/meta-ads.csv').split(/\r?\n/)[0] === adsHeader, 'Meta demo CSV header does not match the documented contract');
assert(read('demo/crm-leads.csv').split(/\r?\n/)[0] === crmHeader, 'CRM demo CSV header does not match the documented contract');

const ads = parseCsv('demo/meta-ads.csv');
const crm = parseCsv('demo/crm-leads.csv');
assert(ads.length === 14, `Expected 14 Meta campaign/day rows; found ${ads.length}`);
assert(crm.length === 22, `Expected 22 CRM demo leads; found ${crm.length}`);
assert(new Set(ads.map((r) => r.account_id)).size === 1, 'Demo must contain exactly one ad account');
assert(new Set(ads.map((r) => r.currency)).size === 1, 'Demo must use one currency');
assert(new Set(ads.map((r) => r.timezone)).size === 1, 'Demo must use one time zone');

const sums = new Map();
const campaignDays = new Set();
for (const row of ads) {
  const dayKey = `${row.account_id}/${row.campaign_id}/${row.date}`;
  assert(!campaignDays.has(dayKey), `Duplicate campaign/day row: ${dayKey}`);
  campaignDays.add(dayKey);
  assert(/^\d{4}-\d{2}-\d{2}$/.test(row.date) && !Number.isNaN(Date.parse(`${row.date}T00:00:00Z`)), `Invalid date: ${row.date}`);
  const spend = Number(row.spend);
  const leads = Number(row.leads);
  const impressions = Number(row.impressions);
  const clicks = Number(row.clicks);
  assert(Number.isFinite(spend) && spend >= 0, `Invalid spend on ${row.date}/${row.campaign_id}`);
  assert(Number.isInteger(leads) && leads >= 0, `Invalid leads on ${row.date}/${row.campaign_id}`);
  assert(Number.isInteger(impressions) && impressions >= 0, `Invalid impressions on ${row.date}/${row.campaign_id}`);
  assert(Number.isInteger(clicks) && clicks >= 0, `Invalid clicks on ${row.date}/${row.campaign_id}`);
  const prior = sums.get(row.campaign_id) ?? {spend: 0, leads: 0};
  prior.spend += spend;
  prior.leads += leads;
  sums.set(row.campaign_id, prior);
}

const stages = new Map();
const leadIds = new Set();
for (const row of crm) {
  assert(!leadIds.has(row.lead_id), `Duplicate CRM lead ID: ${row.lead_id}`);
  leadIds.add(row.lead_id);
  assert(/^\d{4}-\d{2}-\d{2}$/.test(row.created_date) && !Number.isNaN(Date.parse(`${row.created_date}T00:00:00Z`)), `Invalid CRM date: ${row.created_date}`);
  const values = stages.get(row.campaign_id) ?? {qualified: 0, total: 0};
  values.total += 1;
  if (row.stage === 'qualified') values.qualified += 1;
  stages.set(row.campaign_id, values);
  assert(sums.has(row.campaign_id), `CRM lead ${row.lead_id} has no matching campaign ID`);
}

const checklist = sums.get('checklist-download');
const checklistCrm = stages.get('checklist-download');
const workflow = sums.get('workflow-review');
const workflowCrm = stages.get('workflow-review');
assert(checklist?.spend === 700 && checklist?.leads === 14, 'Checklist demo totals should be $700 and 14 leads');
assert(checklistCrm?.qualified === 2 && checklistCrm?.total === 14, 'Checklist CRM sample should contain 2 qualified of 14');
assert(workflow?.spend === 800 && workflow?.leads === 8, 'Workflow review demo totals should be $800 and 8 leads');
assert(workflowCrm?.qualified === 4 && workflowCrm?.total === 8, 'Workflow CRM sample should contain 4 qualified of 8');
assert(checklist.spend / checklist.leads === 50, 'Checklist CPL should calculate to $50');
assert(checklist.spend / checklistCrm.qualified === 350, 'Checklist cost per qualified lead should calculate to $350');
assert(workflow.spend / workflow.leads === 100, 'Workflow review CPL should calculate to $100');
assert(workflow.spend / workflowCrm.qualified === 200, 'Workflow review cost per qualified lead should calculate to $200');
assert([...sums.values()].reduce((n, row) => n + row.spend, 0) === 1500, 'Total demo spend should be $1,500');
assert([...sums.values()].reduce((n, row) => n + row.leads, 0) === 22, 'Total Meta leads should be 22');
assert([...stages.values()].reduce((n, row) => n + row.qualified, 0) === 6, 'Total qualified CRM leads should be 6');
const expectedBrief = read('demo/EXPECTED-BRIEF.md');
for (const value of ['$50', '$100', '$350', '$200', '$1,500', '$250', 'synthetic', 'small']) {
  assert(expectedBrief.includes(value), `Expected brief is missing ${value}`);
}
for (const file of ['docs/META-CONNECTION.md', 'skills/META-DAILY-REVIEW.md', 'skills/META-WEEKLY-REVIEW.md', 'routines/DAILY.md', 'routines/WEEKLY.md']) {
  assert(/read.only/i.test(read(file)), `${file} must preserve the read-only boundary`);
}
assert(read('README.md').includes('does not install itself into Grok Bot'), 'README must explain the pack is not automatically installed');

if (failures.length) {
  for (const failure of failures) console.error(`FAIL ${failure}`);
  process.exitCode = 1;
} else {
  console.log('Pack check passed: CSV contracts, demo totals, CRM joins, and safety documentation are consistent.');
}
