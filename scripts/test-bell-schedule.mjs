import assert from 'node:assert/strict';
import {calendar,scheduleFor,schoolClock,minutes} from '../bell-schedule.mjs';

assert.equal(scheduleFor('2026-12-14').title,'Regular A day');
assert.equal(scheduleFor('2026-12-15').rows[1][0],'1B');
assert.deepEqual(scheduleFor('2026-12-15').rows.at(-1),['3B','13:55','15:45']);
for(const [date,p] of Object.entries(calendar.finals)) {
  const s=scheduleFor(date);
  assert.equal(s.rows[1][0],p+'A');assert.equal(s.rows[3][0],p+'B');
  assert.equal(s.rows.at(-1)[2],'13:35');
}
assert.deepEqual(scheduleFor('2026-12-09').rows[0],['1A','08:30','09:40']);
assert.equal(scheduleFor('2027-01-06').rows[0][0],'1A');
assert.equal(scheduleFor('2027-01-20').title,'Wednesday · Falcon Flex');
assert.equal(scheduleFor('2027-01-20').rows[0][0],'Period 1');
assert.deepEqual(scheduleFor('2027-01-27').rows.map(r=>r.slice(1)),scheduleFor('2026-12-09').rows.map(r=>r.slice(1)));
for(const date of ['2026-12-21','2026-12-31','2027-01-01','2027-01-04','2027-01-18','2027-02-12','2027-02-15','2027-03-29','2027-04-02']) {
  assert.equal(scheduleFor(date).status,'closed',date);assert.equal(scheduleFor(date).rows.length,0);
}
assert.equal(scheduleFor('2027-01-05').title,'Regular B day');
assert.equal(scheduleFor('2027-04-05').title,'Regular A day');
assert.equal(scheduleFor('2027-01-15').rows.some(r=>r[0]==='Pep rally'),true);
assert.equal(scheduleFor('2027-01-13').status,'pending');
assert.equal(scheduleFor('2027-05-27').status,'pending');
assert.equal(scheduleFor('2027-05-28').status,'unavailable');
assert.equal(scheduleFor('2026-12-19').status,'closed');
assert.equal(scheduleFor('2027-02-30').status,'unavailable');
assert.equal(schoolClock(new Date('2026-12-16T07:59:59Z')).date,'2026-12-15');
assert.equal(schoolClock(new Date('2026-12-16T08:00:00Z')).date,'2026-12-16');
assert.equal(schoolClock(new Date('2027-03-15T06:59:59Z')).date,'2027-03-14');
assert.equal(schoolClock(new Date('2027-03-15T07:00:00Z')).date,'2027-03-15');
let count=0;
for(let date=new Date('2026-08-04T12:00:00Z');date<=new Date('2027-05-27T12:00:00Z');date.setUTCDate(date.getUTCDate()+1)) {
  const s=scheduleFor(date.toISOString().slice(0,10));
  let previous=0;
  for(const [label,start,end] of s.rows) {
    assert.ok(label&&minutes(start)<minutes(end));assert.ok(minutes(start)>=previous);previous=minutes(end);
  }
  if(s.status!=='school')assert.equal(s.rows.length,0);
  count++;
}
console.log(`Schedule checks passed for ${count} calendar dates, finals, closures, Falcon Flex, and Pacific midnight/DST.`);
