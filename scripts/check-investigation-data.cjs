// Offline check of the bundled data and trace provenance. Run from project root.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const path = require('node:path');
const folder = path.join('public','documents','investigation-lab');
const raw = fs.readFileSync('src/data/investigationCases.ts','utf8');
const cases = JSON.parse(raw.split('export const investigationCases: InvestigationCase[] = ')[1]);
const evidence = fs.readFileSync(path.join(folder,'diagnostic_scenario_evaluation.txt'),'utf8');
assert.equal(cases.length,8);assert.equal(new Set(cases.map(c=>c.id)).size,8);assert.equal(cases.filter(c=>c.replay).length,3);
let rowCount=0, valuesChecked=0;
for(const c of cases){
  const [header,...rows] = fs.readFileSync(path.join(folder,c.dataset),'utf8').trim().split(/\r?\n/).map(line=>line.split(','));
  assert.equal(rows.length,c.rows);rowCount+=rows.length;
  for(const [i,metric] of ['permeate_flow','pressure_drop','tds_salt_rejection_pct'].entries()){
    const col=header.indexOf(metric),time=header.indexOf('timestamp');assert.ok(col>=0&&time>=0);
    for(const [j,day] of c.days.entries()){
      const values=rows.filter(row=>row[time].slice(0,10)===day).map(row=>Number(row[col]));
      assert.equal(values.length,288);assert.ok(values.every(Number.isFinite));
      const mean=values.reduce((sum,n)=>sum+n,0)/values.length;assert.ok(Math.abs(mean-c.daily[i][j])<0.000006);valuesChecked++;
    }
  }
  assert.ok(evidence.includes(`${c.dataset}: actual=${c.outcome}, termination=${c.termination}`));
  if(c.replay){
    const records=fs.readFileSync(path.join(folder,c.replay.file),'utf8').trim().split(/\r?\n/).map(JSON.parse);
    assert.equal(records[0].dataset,c.dataset);assert.equal(records[0].task_id,c.replay.taskId);
    const observations=records.filter(r=>r.record_type==='tool_observation');
    assert.deepEqual(observations.map(r=>r.source),c.replay.steps.map(s=>s.tool));
    const outcome=records.at(-1);assert.equal(outcome.termination_reason,c.termination);assert.equal(outcome.tool_call_count,c.toolCalls);assert.equal(outcome.audit_integrity.valid,c.replay.audit);
  }
}
assert.equal(rowCount,16128);assert.equal(valuesChecked,168);
console.log(`PASS: ${cases.length} datasets; ${rowCount.toLocaleString('en-US')} rows; ${valuesChecked} daily means; 3 matching execution traces; evaluation labels verified.`);
