// O'Farrell 2026–27. See SCHEDULE.md for sources and update instructions.
export const calendar = {
  firstDay:'2026-08-04', lastDay:'2027-05-27', checked:'2026-12-15',
  closures:[
    ['2026-09-07','2026-09-07','Labor Day'],
    ['2026-09-28','2026-10-02','Fall break'],
    ['2026-10-05','2026-10-05','Staff development · No students'],
    ['2026-11-11','2026-11-11','Veterans Day'],
    ['2026-11-23','2026-11-27','Thanksgiving break'],
    ['2026-12-21','2027-01-01','Winter break'],
    ['2027-01-04','2027-01-04','Staff development · No students'],
    ['2027-01-18','2027-01-18','Martin Luther King Jr. Day'],
    ['2027-02-12','2027-02-15','Presidents’ Day weekend'],
    ['2027-03-29','2027-04-02','Spring break']
  ],
  // These rotations are explicitly labeled in the school calendar.
  wednesdays:{'2026-08-12':'B','2026-08-19':'A','2026-08-26':'B','2026-09-02':'A','2026-09-09':'A','2026-09-16':'B','2026-09-23':'A','2026-10-07':'A','2026-10-14':'B','2026-10-28':'A','2026-11-04':'B','2026-11-18':'A','2026-12-02':'B','2026-12-09':'A','2027-01-06':'A'},
  finals:{'2026-12-16':1,'2026-12-17':2,'2026-12-18':3,'2027-05-19':1,'2027-05-20':2,'2027-05-21':3},
  rallies:['2026-10-16','2026-11-06','2027-01-15','2027-03-19'],
  // A named event is not enough to infer its unpublished timetable.
  pending:{
    '2026-08-04':'First day · Extended Homebase and six periods',
    '2026-10-13':'Airband · Homebase day',
    '2026-10-21':'PSAT day',
    '2026-12-11':'Extended lunch · Spirit week',
    '2027-01-13':'Dodgeball day',
    '2027-02-03':'All College Trip',
    '2027-03-17':'Homebase Olympics',
    '2027-05-18':'Decision Day',
    '2027-05-24':'Standouts and Scholarships Ceremony',
    '2027-05-26':'Graduation day',
    '2027-05-27':'Last day of school'
  },
  // Explicit date corrections take priority over recurring rules.
  overrides:{}
};

const regular = side => [
  ['Homebase','08:30','09:10'],['1'+side,'09:15','11:05'],
  ['Nutrition break','11:10','11:20'],['2'+side,'11:25','13:15'],
  ['Lunch','13:20','13:50'],['3'+side,'13:55','15:45']
];
const minimum = side => [
  [side?'1'+side:'Period 1','08:30','09:40'],
  [side?'2'+side:'Period 2','09:45','10:45'],
  ['Nutrition break','10:50','11:00'],
  [side?'3'+side:'Period 3','11:05','12:05'],['Homebase','12:10','13:35']
];
const modified = side => [
  ['Homebase','08:30','08:55'],['1'+side,'09:00','10:20'],
  ['2'+side,'10:25','11:00'],['Nutrition break','11:05','11:15'],
  ['2'+side+' (continued)','11:20','12:10'],['3'+side,'12:15','13:35']
];
const rally = side => [
  ['Homebase','08:30','08:50'],['1'+side,'08:55','10:40'],
  ['Nutrition break','10:45','10:55'],['2'+side,'11:00','12:45'],
  ['Pep rally','12:50','13:20'],['Lunch','13:25','13:55'],['3'+side,'14:00','15:45']
];
const sixPeriod = [
  ['Homebase','08:30','08:55'],['1A','09:00','09:55'],['1B','10:00','10:55'],
  ['Nutrition break','11:00','11:10'],['2A','11:15','12:10'],['2B','12:15','13:10'],
  ['Lunch','13:15','13:45'],['3A','13:50','14:45'],['3B','14:50','15:45']
];
const luau = [
  ['Homebase','08:30','08:45'],['1B','08:50','10:35'],['Nutrition break','10:40','10:50'],
  ['2B','10:55','12:40'],['Lunch','12:45','13:15'],['3B','13:20','15:05'],
  ['Homebase','15:10','15:15'],['Luau','15:15','16:00']
];

const pacificClock=new Intl.DateTimeFormat('en-US',{
    timeZone:'America/Los_Angeles',year:'numeric',month:'2-digit',day:'2-digit',
    hour:'2-digit',minute:'2-digit',hourCycle:'h23'
  });
export function schoolClock(now = new Date()) {
  const parts = Object.fromEntries(pacificClock.formatToParts(now).filter(p=>p.type!=='literal').map(p=>[p.type,p.value]));
  return {date:`${parts.year}-${parts.month}-${parts.day}`,minute:Number(parts.hour)*60+Number(parts.minute)};
}
export function minutes(time) {const [h,m]=time.split(':').map(Number);return h*60+m;}
export function clockLabel(time) {
  const [h,m]=time.split(':').map(Number);
  return `${h%12||12}:${String(m).padStart(2,'0')} ${h<12?'AM':'PM'}`;
}
const calendarLabel=new Intl.DateTimeFormat('en-US',{timeZone:'UTC',weekday:'long',month:'long',day:'numeric',year:'numeric'});
export function dateLabel(date) {
  return calendarLabel.format(new Date(date+'T12:00:00Z'));
}
function result(date,title,rows=[],status='school',note='') {return {date,title,rows,status,note};}
export function scheduleFor(date) {
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date)) return result(date,'Choose a valid date',[],'unavailable');
  const d=new Date(date+'T12:00:00Z');
  if(Number.isNaN(d.getTime()) || d.toISOString().slice(0,10)!==date) return result(date,'Choose a valid date',[],'unavailable');
  if(calendar.overrides[date]) return {date,...calendar.overrides[date]};
  if(date<calendar.firstDay || date>calendar.lastDay) return result(date,'Outside the 2026–27 school calendar',[],'unavailable','Choose a date between August 4, 2026 and May 27, 2027.');
  const closed=calendar.closures.find(([start,end])=>date>=start&&date<=end);
  if(closed) return result(date,'No school',[],'closed',closed[2]);
  const day=d.getUTCDay();
  if(day===0||day===6) return result(date,'No school',[],'closed','Weekend');
  if(calendar.finals[date]) {
    const p=calendar.finals[date];
    return result(date,`Finals · ${p}A / ${p}B`,[
      ['Homebase','08:30','09:05'],[p+'A','09:10','11:10'],
      ['Nutrition break','11:15','11:30'],[p+'B','11:35','13:35']
    ],'school','Finals schedule · Dismissal at 1:35 PM');
  }
  if(date>='2026-09-21'&&date<='2026-09-25') return result(date,'PAL conferences',[],'pending','Special bell times need confirmation. Follow the school’s conference-day directions.');
  if(calendar.pending[date]) return result(date,calendar.pending[date],[],'pending','A special day is listed in the school calendar. Exact bell times are awaiting confirmation.');
  const side=day===1||day===4?'A':'B';
  if(calendar.rallies.includes(date)) return result(date,'Pep rally · '+side+' day',rally(side));
  if(date==='2026-08-05') return result(date,'Six-period day',sixPeriod);
  if(date==='2026-08-07') return result(date,'Luau · B day',luau);
  if(date==='2026-09-09') return result(date,'Modified A day',modified('A'));
  if(day===3) {
    if(date>='2027-01-20') return result(date,'Wednesday · Falcon Flex',minimum(''),'school','Wednesday schedule · Dismissal at 1:35 PM');
    const rotation=calendar.wednesdays[date];
    if(rotation) return result(date,`Minimum day · ${rotation}`,minimum(rotation));
    return result(date,'Wednesday schedule',[],'pending','The Wednesday timetable needs confirmation.');
  }
  return result(date,'Regular '+side+' day',regular(side));
}
