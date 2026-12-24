import {schoolClock,scheduleFor,minutes,clockLabel,dateLabel} from './bell-schedule.mjs?v=fast-schedule';
const picker=document.getElementById('schedule-date');
const tbody=document.getElementById('schedule-rows');
const schedulePanel=document.querySelector('.native-schedule');
const enlargeButton=document.getElementById('schedule-enlarge');
const dateError=document.getElementById('schedule-error');
const shortDate=new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'});
const rangeHint=`Choose a date from ${shortDate.format(new Date(picker.min))} through ${shortDate.format(new Date(picker.max))}, or select Today.`;
let followToday=true;
let lastPreview;
let signature='';
function render() {
  const now=schoolClock();
  if(followToday) picker.value=now.date;
  const selected=picker.value;
  if(!selected || (!followToday && !picker.validity.valid)){
    schedulePanel.hidden=true;
    enlargeButton.disabled=true;
    picker.setAttribute('aria-invalid','true');
    if(!dateError.textContent) dateError.textContent=rangeHint;
    signature='';
    return;
  }
  if(schedulePanel.hidden){
    picker.removeAttribute('aria-invalid');
    dateError.textContent='';
    schedulePanel.hidden=false;
    enlargeButton.disabled=false;
  }
  const schedule=scheduleFor(selected);
  const live=selected===now.date;
  const active=live?schedule.rows.findIndex(([,start,end])=>now.minute>=minutes(start)&&now.minute<minutes(end)):-1;
  const key=`${selected}/${active}/${live}`;
  if(key===signature) return;
  signature=key;
  document.getElementById('schedule-date-label').textContent=(live?'':'Viewing · ')+dateLabel(selected);
  document.getElementById('schedule-title').textContent=schedule.title;
  const status=document.getElementById('schedule-now');
  status.textContent=active>=0?`Now: ${schedule.rows[active][0]} · Ends ${clockLabel(schedule.rows[active][2])}`:'';
  status.hidden=active<0;
  document.getElementById('schedule-table').hidden=!schedule.rows.length;
  tbody.replaceChildren();
  schedule.rows.forEach(([label,start,end],index)=>{
    const row=document.createElement('tr');
    const heading=document.createElement('th');heading.scope='row';heading.textContent=label;
    const time=document.createElement('td');time.textContent=`${clockLabel(start)} – ${clockLabel(end)}`;
    if(index===active){
      row.classList.add('is-current');row.setAttribute('aria-current','time');
      const badge=document.createElement('span');badge.className='schedule-now-tag';badge.textContent='Now';heading.append(badge);
    }
    row.append(heading,time);tbody.append(row);
  });
  const note=document.getElementById('schedule-note');
  note.textContent=schedule.note;note.hidden=!schedule.note;
  note.classList.toggle('needs-confirmation',schedule.status==='pending');
}
function previewDate(){
  // Native date pickers can emit both input and change for a single edit.
  if (!followToday && picker.value === lastPreview) return;
  lastPreview=picker.value;
  followToday=false;
  render();
}
picker.addEventListener('input',previewDate);
picker.addEventListener('change',previewDate);
document.getElementById('schedule-today').addEventListener('click',()=>{followToday=true;render();});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)render();});
setInterval(render,30000);
render();

// Move the live schedule into the modal so period updates continue unchanged.
const scheduleHome=document.createComment('Bell schedule position');
schedulePanel.before(scheduleHome);
const scheduleDialog=document.getElementById('schedule-dialog');
let previousOverflow='';
enlargeButton.addEventListener('click',()=>{
  document.getElementById('schedule-dialog-content').append(schedulePanel);
  previousOverflow=document.body.style.overflow;
  document.body.style.overflow='hidden';
  scheduleDialog.showModal();
});
scheduleDialog.addEventListener('close',()=>{
  scheduleHome.after(schedulePanel);
  document.body.style.overflow=previousOverflow;
  enlargeButton.focus();
});
scheduleDialog.addEventListener('click',event=>{
  if(event.target!==scheduleDialog)return;
  const box=scheduleDialog.getBoundingClientRect();
  if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)scheduleDialog.close();
});
