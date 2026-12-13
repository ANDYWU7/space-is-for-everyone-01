'use strict';

const icons = {
  math: '<path d="M7 8h10M12 3v10m9-7 8 8m0-8-8 8M6 25h12m-6-6v12m11-7h9m-9 5h9"/>',
  science: '<path d="M13 3h10m-8 0v10L6 28a3 3 0 0 0 3 5h18a3 3 0 0 0 3-5l-9-15V3M11 22h14"/><circle cx="16" cy="27" r="1"/><circle cx="21" cy="18" r="1"/>',
  reading: '<path d="M18 9C13 5 6 5 3 7v23c5-2 11-1 15 2m0-23c5-4 12-4 15-2v23c-5-2-11-1-15 2Zm0 0v23M8 12l5 1m-5 5 5 1m10-6 5-1m-5 7 5-1"/>',
  art: '<path d="m8 27 16-19 6 5-16 19-8 2Zm13-16 6 5M7 25l8 7M7 6l2 3 4 1-4 1-2 4-1-4-4-1 4-1Z"/>',
  engineering: '<rect x="5" y="8" width="26" height="19" rx="4"/><path d="M18 3v5m-7 19-3 5m17-5 3 5M1 15h4m26 0h4M12 22h12"/><circle cx="12" cy="15" r="2"/><circle cx="24" cy="15" r="2"/>',
  history: '<circle cx="18" cy="19" r="13"/><path d="M18 10v10l7 4M13 2h10M3 6l4 4m22 0 4-4"/>'
};
function icon(id) { return `<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[id]}</svg>`; }

const activityNames = {
  math: 'Calculate a rover route',
  science: 'Predict motion on the Moon',
  reading: 'Write an observation report',
  art: 'Design a mission patch',
  engineering: 'Assemble a rover',
  history: 'Arrange a mission timeline'
};

const roverParts = [
  { id: 'wheels', name: 'Wheels', description: 'Move across the ground.', drawing: '<circle cx="16" cy="16" r="11"/><circle cx="16" cy="16" r="4"/><path d="m8 8 5 5m6 6 5 5M8 24l5-5m6-6 5-5"/>' },
  { id: 'panel', name: 'Solar panel', description: 'Collect energy from sunlight.', drawing: '<path d="M8 5h16l5 16H3ZM6 13h20M13 5l-2 16m8-16 2 16m-5 0v6m-5 0h10"/>' },
  { id: 'camera', name: 'Camera', description: 'Observe the surroundings.', drawing: '<rect x="3" y="9" width="26" height="17" rx="4"/><circle cx="16" cy="17.5" r="5"/><path d="m9 9 2-4h9l2 4"/>' }
];

const patchColors = [
  ['#173c4a', 'Deep teal'],
  ['#4b2869', 'Dark purple'],
  ['#852f4c', 'Berry red'],
  ['#e0c988', 'Pale gold']
];

// Each subject has its own drawing. The entire drawing and label form one button.
const activityDrawings = {
  math: `<path d="M35 102h170M45 97v10m30-10v10m30-10v10m30-10v10m30-10v10m30-10v10" stroke="currentColor" opacity=".45"/><path d="M48 79q60-26 131-17" stroke="currentColor" stroke-dasharray="3 6" opacity=".6"/><g class="drawing-rover"><path d="m65 57 8-22h49l12 22" fill="#355773" stroke="#adcdf3" stroke-width="2"/><rect x="60" y="54" width="83" height="26" rx="8" fill="#acc9e8"/><path d="M88 55V35m20 20V35m-33 9h48" stroke="#36546d" stroke-width="2"/><path d="m129 54 7-17h14m-14 0v-9" stroke="#cde2f6" stroke-width="3"/><circle cx="78" cy="82" r="12" fill="#1b293d" stroke="#8ab4dd" stroke-width="3"/><circle cx="128" cy="82" r="12" fill="#1b293d" stroke="#8ab4dd" stroke-width="3"/><circle cx="78" cy="82" r="4" fill="#829cb7"/><circle cx="128" cy="82" r="4" fill="#829cb7"/><circle cx="150" cy="35" r="4" fill="#e3c88c"/></g><path d="M181 69V24l25 8-25 8" stroke="#c5def7" stroke-width="2" fill="#81aacb"/><text x="159" y="92" fill="currentColor" font-size="11" >8 km</text>`,
  science: `<ellipse cx="121" cy="65" rx="86" ry="39" transform="rotate(-13 121 65)" stroke="currentColor" opacity=".4" stroke-dasharray="3 5"/><circle cx="119" cy="65" r="35" fill="#779cb1"/><path d="m99 39 10 7-3 12 12 5-3 16 12 8 15-17-4-16-13-3-4-20m-31 27 12 6-2 16" fill="#a6c7b2"/><path d="M118 32a35 35 0 0 1 13 65 35 35 0 0 0-13-65" fill="#42637f" opacity=".6"/><g class="drawing-moon"><circle cx="195" cy="43" r="15" fill="#ded9c8"/><circle cx="190" cy="40" r="4" fill="#b3b5b1"/><circle cx="200" cy="48" r="3" fill="#b3b5b1"/></g><path d="m164 56-12 5 10 5m-10-5h24" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="m49 29 2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="#d3c2f2"/>`,
  reading: `<g transform="rotate(-5 113 65)"><path d="M53 28q30-12 62 1 30-13 62-1v72q-31-10-62 1-31-11-62-1Z" fill="#dfc895" stroke="#efdcb3" stroke-width="2"/><path d="M115 29v72" stroke="#9a835b" stroke-width="2"/><path d="m64 43 37 1m-37 9 37 1m-37 9 29 1m-29 9 35 1m-35 9 25 1" stroke="#8c795d" stroke-width="2" stroke-linecap="round"/><ellipse cx="146" cy="59" rx="19" ry="13" fill="#b4a38a"/><ellipse cx="146" cy="59" rx="11" ry="7" fill="#968672"/><path d="m128 83 32-1" stroke="#8c795d" stroke-width="2"/></g><g class="drawing-pencil"><g transform="rotate(28 182 64)"><path d="M178 26h10v59l-5 13-5-13Z" fill="#edb375"/><path d="M178 26v-7a5 5 0 0 1 10 0v7" fill="#dc9a9d"/><path d="M178 80h10l-5 18Z" fill="#e9d9b6"/><path d="m181 93 2 5 2-5" fill="#445060"/></g></g>`,
  art: `<g class="drawing-patch"><path d="M114 16 151 30v35c0 22-20 36-37 43-17-7-37-21-37-43V30Z" fill="#5f3f5a" stroke="#e5adc6" stroke-width="2"/><path d="m114 26 28 11v28c0 15-15 27-28 33-13-6-28-18-28-33V37Z" stroke="#c081a2"/><circle cx="114" cy="57" r="17" fill="#e7d6b7"/><ellipse cx="114" cy="58" rx="28" ry="7" transform="rotate(-25 114 58)" stroke="#e2b38f" stroke-width="4"/><path d="M99 82h30" stroke="#e5adc6" stroke-width="2"/></g><g class="drawing-colors"><circle cx="176" cy="38" r="10" fill="#90c7be"/><circle cx="194" cy="61" r="10" fill="#c4b4e2"/><circle cx="179" cy="87" r="10" fill="#e3bc88"/></g><path d="m49 73 14-41 8 3-14 41-8 8Z" fill="#d5b28e"/><path d="m63 32 3-9c2-6 11-3 9 3l-4 9" fill="#acbac8"/><path d="m50 79-1 5 5-3" fill="#ebd9b9"/>`,
  engineering: `<path d="M42 31h160M42 51h160M42 71h160M42 91h160M62 20v88m30-88v88m30-88v88m30-88v88m30-88v88" stroke="currentColor" opacity=".08"/><g class="drawing-machine"><rect x="74" y="55" width="88" height="30" rx="8" fill="#a3c8c4" stroke="#c2e4db" stroke-width="2"/><path d="m84 54 6-29h57l7 29Z" fill="#355f6c" stroke="#94c7c3" stroke-width="2"/><path d="m101 27-3 25m19-25v25m16-25 4 25M87 40h63" stroke="#90b6bf" stroke-width="1.5"/><path d="M162 65h16l10-19h10" stroke="#c2e4db" stroke-width="4" stroke-linecap="round"/><circle cx="199" cy="43" r="7" fill="#577e85" stroke="#b1d7cc" stroke-width="2"/><path d="M122 25V15h12" stroke="#b1d7cc" stroke-width="2"/><circle cx="136" cy="15" r="3" fill="#e0c995"/><g class="drawing-wheels"><circle cx="86" cy="89" r="13" fill="#192c35" stroke="#75a8a7" stroke-width="3"/><circle cx="151" cy="89" r="13" fill="#192c35" stroke="#75a8a7" stroke-width="3"/><path d="m80 83 12 12m-12 0 12-12m53 0 12 12m-12 0 12-12" stroke="#adcfc4" stroke-width="2"/></g><circle cx="95" cy="67" r="3" fill="#dcd39e"/><path d="M110 68h30" stroke="#41636c" stroke-width="3"/></g>`,
  history: `<path d="M40 76h160" stroke="#c6b47a" stroke-width="2"/><path d="m194 71 7 5-7 5" stroke="#c6b47a" stroke-width="2" fill="none"/><g class="drawing-milestones"><circle cx="62" cy="76" r="5" fill="#e3d191"/><circle cx="120" cy="76" r="5" fill="#e3d191"/><circle cx="178" cy="76" r="5" fill="#e3d191"/><g transform="translate(62 41) rotate(-20)"><circle r="11" fill="#b0b8b6"/><path d="M-17-17 17 17M-17 17 17-17" stroke="#dbd6bd" stroke-width="2"/><path d="M-10-10 10 10" stroke="#728c99" stroke-width="8"/></g><path d="m120 23 10 15-3 22h-14l-3-22Z" fill="#e4d6b6"/><path d="m120 23 7 10h-14Z" fill="#bc8f70"/><circle cx="120" cy="42" r="4" fill="#668998"/><path d="m115 60 5 7 5-7" fill="#dcb273"/><circle cx="178" cy="42" r="19" fill="#bbc1b1"/><circle cx="172" cy="37" r="5" fill="#929f99"/><circle cx="184" cy="47" r="4" fill="#929f99"/></g><g fill="currentColor"  font-size="10" text-anchor="middle"><text x="62" y="99">1957</text><text x="120" y="99">1961</text><text x="178" y="99">1969</text></g>`
};

function activityDrawing(id) {
  return `<svg class="activity-drawing" viewBox="0 0 240 128" fill="none" aria-hidden="true" focusable="false">${activityDrawings[id]}</svg>`;
}

const missions = [
  { id:'math', title:'Math', time:'8–10 min', teaser:'Use measurements and multiplication to calculate a rover’s travel distance and fuel needs.', badge:'Measurement', discoverTitle:'Measuring a space journey', discover:'Space teams use math to plan how far to travel, how much fuel to carry, and how long a journey will take. A unit tells us what a number measures: kilometers for distance, liters for fuel, and hours for time.', connection:'Scientists study how a rover moves, while math helps them measure how far it goes.', tryTitle:'Calculate how far a rover travels', tryCopy:'Our practice rover travels 5 kilometers each hour at a steady speed. Drag the round handle or use the arrow keys to change the travel time and see how far the rover goes.', finalTitle:'Calculate the fuel needed', finalCopy:'Your rover needs 3 liters of fuel for each kilometer. The base is 8 kilometers away. How many liters do you need for the one-way trip?', takeaway:'You used multiplication and units to plan a space journey.' },
  { id:'science', title:'Science', time:'8–10 min', teaser:'Predict how objects fall on the Moon and learn how gravity affects motion.', badge:'Gravity', discoverTitle:'How scientists study motion', discover:'Scientists ask questions, make predictions, and test ideas. Physics is the part of science that studies things like motion, energy, and forces. Gravity is a force that pulls objects toward each other.', connection:'Engineers use scientific findings to build spacecraft, and math helps scientists compare the measurements behind those findings.', tryTitle:'Predict how objects fall on the Moon', tryCopy:'Imagine dropping a hammer and a feather together on the Moon, where there is almost no air. With air resistance out of the way, what would you predict?', finalTitle:'Why does the Moon orbit Earth?', finalCopy:'The Moon moves around Earth. Which explanation best describes why its path curves instead of going straight off into space?', takeaway:'You made a prediction and explored how gravity shapes motion.' },
  { id:'reading', title:'Reading & Writing', time:'10–12 min', teaser:'Use a rover’s observations to write a report that separates evidence from an explanation.', badge:'Report Writing', discoverTitle:'Writing about observations', discover:'Writers help people understand a mission’s findings by turning notes into clear reports. An observation is something you notice or measure. An inference is an idea you build from that evidence.', connection:'Writers explain the evidence scientists collect, and artists can illustrate it to help readers understand.', tryTitle:'Identify an observation', tryCopy:'A rover team is studying a new landing site. Which sentence reports an observation instead of a guess?', finalTitle:'Write a mission report', finalCopy:'The rover found a round crater with dark rocks on its rim. In your own words, describe what the rover saw and what you think might explain it. Save your report when you’re ready for your teacher to read it.', takeaway:'You turned observations into a report and kept evidence separate from an idea.' },
  { id:'art', title:'Art & Design', time:'8–10 min', teaser:'Use color, contrast, and symbols to make information about space easier to understand.', badge:'Visual Design', discoverTitle:'Communicating through design', discover:'Space artists imagine worlds and help teams share complex ideas. Designers use color, shape, and contrast to make maps and signs clear. The legend tells readers what each symbol means.', connection:'A rover map combines science measurements, math distances, and visual design.', tryTitle:'Choose colors for a mission patch', tryCopy:'Choose a background for your crew’s mission patch. Compare how easily you can read the light lettering against each background color.', finalTitle:'Make a map easier to read', finalCopy:'Your landing map marks safe zones in green and danger zones in red. Some crew members have difficulty telling those colors apart. Which design makes the map clearer?', takeaway:'You designed a mission patch and used more than color to communicate.' },
  { id:'engineering', title:'Engineering & Technology', time:'10–12 min', teaser:'Choose the systems a rover needs to move, collect energy, and observe its surroundings.', badge:'Rover Engineering', discoverTitle:'How engineers design rovers', discover:'Engineers design, build, test, and improve solutions. Rovers need a way to move, a source of energy, and tools to explore. Technology helps us collect and send information from places people cannot easily reach.', connection:'Engineers use science, math, and design to develop a solution, while writers help the team understand the plan.', tryTitle:'Choose the rover’s systems', tryCopy:'Select an illustrated part to fit it to the rover, then select it again if you want to remove it.', finalTitle:'Power a rover without sunlight', finalCopy:'Your solar-powered rover must explore a cave with no sunlight. What should your engineering team add so the rover can keep working?', takeaway:'You connected rover systems and solved a new engineering problem.' },
  { id:'history', title:'History & Teamwork', time:'10–12 min', teaser:'Put space missions in chronological order and consider how teams make decisions.', badge:'History and Teamwork', discoverTitle:'Learning from earlier missions', discover:'History helps us understand how earlier discoveries made new missions possible. Timelines put events in order. Cosmic history looks even farther back: how stars, planets, and our universe changed over time. Teams connect many kinds of expertise to explore those questions.', connection:'People on a space team use knowledge from different subjects to solve problems together.', tryTitle:'Arrange space missions by date', tryCopy:'Put the events in order from earliest to latest. Drag the dotted handles or use the arrow buttons to move an event.', finalTitle:'Make a decision as a team', finalCopy:'Your team disagrees about where to send a rover. One person studies the rocks, another calculates the route, and another designs the map. What is the best next step?', takeaway:'You connected space milestones and found a way for every teammate to contribute.' }
];

const STORAGE_KEY = 'space-for-everyone-v1';
let storageAvailable = true;
function normalizeState(saved = {}) {
  return Object.fromEntries(missions.map(({id}) => {
    const mission = saved?.[id];
    return [id, {
      step: Number.isInteger(mission?.step) ? Math.max(0, Math.min(2, mission.step)) : 0,
      completed: mission?.completed === true,
      work: mission?.work && typeof mission.work === 'object' && !Array.isArray(mission.work) ? mission.work : {}
    }];
  }));
}

function readState() {
  let stored;
  try {
    stored = localStorage.getItem(STORAGE_KEY);
  } catch {
    storageAvailable = false;
    return normalizeState();
  }
  try {
    return normalizeState(JSON.parse(stored ?? '{}'));
  } catch {
    return normalizeState();
  }
}

let state = readState();
let activeFilter = 'all';
let activeMission = null;
let currentStep = 0;
let currentPassed = false;
let timeline = [2,0,3,1];
let timelineDrag = null;
let fitted = new Set();
const missionDialog = document.querySelector('#mission-dialog');
const infoDialog = document.querySelector('#info-dialog');
const missionContent = document.querySelector('#mission-content');
const infoContent = document.querySelector('#info-content');
const $ = (selector, root = document) => root.querySelector(selector);
const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    storageAvailable = true;
  } catch {
    storageAvailable = false;
  }
  updateSaveNote();
}

function updateSaveNote() {
  $('#save-note-text').textContent = storageAvailable ? 'Work saved in this browser' : 'Work available for this visit';
}

function saveWork(values) {
  Object.assign(state[activeMission.id].work, values);
  save();
}
function completedCount() { return missions.filter(m => state[m.id].completed).length; }

function nextUnfinishedMission(after) {
  const nextIndex = missions.indexOf(after) + 1;
  return [...missions.slice(nextIndex), ...missions.slice(0, nextIndex)]
    .find(mission => !state[mission.id].completed);
}

function updateDashboard() {
  const count = completedCount();
  $('#progress-label').textContent = `${count} / 6 missions`;
  $('#progress-fill').style.width = `${count / 6 * 100}%`;
  $('.progress-track').setAttribute('aria-valuenow', count);
  $('.badge-count').textContent = count;
  $('#badges-button').setAttribute('aria-label', `Your badges, ${count} earned`);
  $('#reward-button').hidden = count !== missions.length;
  if (count === 6) $('.journey-copy h2').textContent = 'All subject missions completed';
  else $('.journey-copy h2').textContent = 'Your mission progress';
  updateSaveNote();
  renderCards();
}
const subjectColors = {
  math: ['#285b8c', '#e9f1f8', '#d7e6f4'],
  science: ['#634683', '#f1ebf7', '#e7dcf0'],
  reading: ['#8b4d1c', '#fbefe1', '#f2dfc9'],
  art: ['#8c4367', '#f8eaf0', '#f1d9e5'],
  engineering: ['#306a61', '#e8f2ee', '#d5e8e1'],
  history: ['#765b20', '#f6f0da', '#eee2bb']
};

function theme(mission) {
  const [accent, tint, iconBackground] = subjectColors[mission.id];
  return `--accent:${accent};--tint:${tint};--icon-bg:${iconBackground}`;
}
function renderCards() {
  const visible = missions.filter(m => activeFilter === 'all' || (activeFilter === 'completed' ? state[m.id].completed : !state[m.id].completed));
  $('#mission-grid').innerHTML = visible.map(m => {
    const progress = state[m.id];
    const label = progress.completed ? 'Review completed mission' : progress.step > 0 ? 'Continue mission' : 'Start mission';
    return `<button type="button" class="mission-card ${progress.completed ? 'completed' : ''}" style="${theme(m)}" data-mission="${m.id}" aria-label="${m.title}: ${label}" aria-describedby="description-${m.id}" aria-haspopup="dialog">
      <span class="activity-art">${activityDrawing(m.id)}</span>
      <span class="activity-text">
        <span class="mission-name">${m.title}</span>
        <span class="activity-caption" id="description-${m.id}">${activityNames[m.id]}</span>
        <span class="activity-time">${progress.step > 0 && !progress.completed ? 'In progress' : m.time}</span>
      </span>
      <span class="activity-affordance" aria-hidden="true">
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="${progress.completed ? 'm3 8 3 3 7-7' : 'm6 3 5 5-5 5'}"/></svg>
      </span>
    </button>`;
  }).join('');
  $('#empty-state').hidden = visible.length > 0;
  $('#empty-state').textContent = activeFilter === 'ready' ? 'You have completed all six missions. Select All missions to review them.' : 'Completed missions will appear here after you finish their final challenges.';
}

function showMission(id) {
  activeMission = missions.find(m => m.id === id);
  currentStep = state[id].completed ? 0 : state[id].step;
  const work = state[id].work;
  fitted = new Set(work.parts ?? []);
  timeline = [...(work.timeline ?? [2,0,3,1])];
  missionDialog.style.cssText = theme(activeMission);
  renderStep();
  if (!missionDialog.open) missionDialog.showModal();
}
function header(m) { return `<div class="dialog-header"><span class="subject-icon">${icon(m.id)}</span><h2 id="dialog-title">${m.title}</h2><button class="close-button" data-action="close" aria-label="Close mission">×</button></div>`; }
function renderStep() {
  const m = activeMission, progress = state[m.id];
  currentPassed = false;
  const stepNames = ['Discover','Try it','Final challenge'];
  missionContent.innerHTML = `${header(m)}<nav class="step-nav" aria-label="Mission steps">${stepNames.map((name,i) => `<button class="step-tab ${i === currentStep ? 'current' : ''} ${i < progress.step || progress.completed ? 'done' : ''}" data-step="${i}" ${i > progress.step && !progress.completed ? 'disabled' : ''} ${i === currentStep ? 'aria-current="step"' : ''}>${i < progress.step || progress.completed ? '✓' : i+1} · ${name}</button>`).join('')}</nav><section class="dialog-body" aria-labelledby="step-title"><h3 id="step-title" tabindex="-1">${m[['discoverTitle','tryTitle','finalTitle'][currentStep]]}</h3><p class="lesson-copy">${m[['discover','tryCopy','finalCopy'][currentStep]]}</p><div id="activity">${currentStep === 0 ? discoverHTML(m) : activityHTML(m,currentStep)}</div><div id="activity-feedback" class="feedback" role="status" hidden></div><div class="dialog-actions"><button class="secondary-button" data-action="${currentStep === 0 ? 'close' : 'back'}">${currentStep === 0 ? 'Back to subjects' : 'Previous step'}</button><button class="primary-button" data-action="next" ${currentPassed ? '' : 'disabled'}>${currentStep === 2 ? 'Complete mission' : currentStep === 0 ? 'Start the activity' : 'Final challenge'}</button></div></section>`;
  if (currentStep === 0) {
    currentPassed = true;
    $('[data-action="next"]', missionContent).disabled = false;
  } else {
    restoreActivity(m, progress.work);
  }
  missionDialog.scrollTop = 0;
  if (missionDialog.open) $('#step-title').focus({preventScroll:true});
}
function discoverHTML(m) {
  return `<p class="connection">${m.connection}</p>`;
}
function options(items) { return `<div class="options">${items.map((label,i)=>`<button class="option-button" data-choice="${i}" aria-pressed="false"><span class="choice-mark" aria-hidden="true"></span><span>${label}</span></button>`).join('')}</div>`; }
function activityHTML(m,step) {
  if (step === 1) {
    switch(m.id) {
      case 'math': return '<div class="lesson-visual"><div class="orbit-demo"><span class="demo-formula" id="distance-value">5 × 1 = 5 km</span></div><label class="question-label" for="hours-range">Travel time</label><div class="range-row"><input id="hours-range" type="range" min="1" max="6" value="1"><output id="hours-output" for="hours-range">1 hour</output></div></div>';
      case 'science': return options(optionLabels['science-1']);
      case 'reading': return options(optionLabels['reading-1']);
      case 'art': return `<div class="lesson-visual"><div id="design-preview" class="design-preview" style="background:${patchColors[0][0]};color:#ffffff"><strong>LUNAR RESEARCH TEAM</strong><p>Moon surface survey</p></div><div class="swatch-row" role="group" aria-label="Mission patch background">${patchColors.map(([color,name],i)=>`<button class="swatch" style="--swatch:${color}" data-swatch="${color}" aria-label="${name}" aria-pressed="${i === 0}"></button>`).join('')}</div><p class="color-caption">Background: <span id="color-name">${patchColors[0][1]}</span></p></div>`;
      case 'engineering': return `<div class="rover-controls" role="group" aria-label="Rover parts">${roverParts.map(part=>`<button class="part-button" data-part="${part.id}" aria-pressed="${fitted.has(part.id)}" aria-describedby="part-${part.id}"><span class="part-state" aria-hidden="true">${fitted.has(part.id) ? '✓' : '+'}</span><svg viewBox="0 0 32 32" aria-hidden="true">${part.drawing}</svg><strong>${part.name}</strong><span class="part-description" id="part-${part.id}">${part.description}</span></button>`).join('')}</div>`;
      case 'history': return '<ol class="timeline-list" id="timeline-list" aria-label="Space milestones, earliest first"></ol><button class="check-button" data-action="check-timeline">Check the timeline</button>';
    }
  }
  switch(m.id) {
    case 'math': return '<form id="math-form"><label class="question-label" for="fuel-answer">3 liters/km × 8 km = ?</label><div class="answer-row"><input class="answer-input" id="fuel-answer" type="number" inputmode="numeric" min="0" max="999" required aria-describedby="fuel-unit"><span class="unit-label" id="fuel-unit">liters of fuel</span><button class="check-button" type="submit">Check answer</button></div></form>';
    case 'science': return options(optionLabels['science-2']);
    case 'reading': return '<form id="report-form"><label class="question-label" for="mission-report">Your report to mission control</label><textarea class="textarea" id="mission-report" placeholder="Write your observations here…" required></textarea><p class="word-count">Your draft stays in this browser. Save the report when you’re finished.</p><button class="check-button" type="submit">Save report</button></form>';
    case 'art': return options(optionLabels['art-2']);
    case 'engineering': return options(optionLabels['engineering-2']);
    case 'history': return options(optionLabels['history-2']);
  }
}
function feedback(message,passed = false) {
  const box = $('#activity-feedback'); box.hidden = false; box.textContent = message; box.classList.toggle('success',passed);
  currentPassed = passed;
  $('[data-action="next"]',missionContent).disabled = !passed;
}
const optionLabels = {
  'science-1': ['The hammer lands first because it is heavier.','They land at the same time.','The feather floats away because the Moon has no gravity.'],
  'reading-1': ['This must be the best landing site on Mars.','The crater is round and has dark rocks on its rim.','There could be ice underneath the rocks.'],
  'science-2': ['Earth’s gravity pulls on the moving Moon and curves its path.','There is no gravity in space, so the Moon stays still.','Clouds push the Moon around Earth.'],
  'art-2': ['Keep only the red and green colors.','Add a triangle for danger, a circle for safe zones, and a labeled legend.','Make all the symbols smaller.'],
  'engineering-2': ['A bigger solar panel that still needs sunlight.','A charged battery to provide stored energy in the dark.','Extra wheels, with no change to the power supply.'],
  'history-2': ['Let the loudest person decide without discussion.','Skip planning and send the rover somewhere at random.','Share each person’s evidence, listen, and choose a route together.']
};

const choices = {
  'science-1': [1,'Without air resistance, both objects fall at the same rate because the Moon’s gravity accelerates them equally.','Think about the air: on the Moon, air resistance does not slow the feather. Both objects still feel gravity.'],
  'reading-1': [1,'The crater’s shape and the rocks can be seen, so this sentence describes an observation. “Must be the best” is an opinion, and “could be ice” is an inference.','Look for something the rover can actually see, rather than an opinion or an explanation that needs testing.'],
  'science-2': [0,'Gravity pulls the Moon toward Earth while its forward motion keeps it traveling around Earth.','Gravity works in space too. Look for an explanation that includes both a moving Moon and Earth’s pull.'],
  'art-2': [1,'Different shapes and a labeled legend help people read the map without relying on color alone.','Try adding another clue besides color. Shapes and labels can communicate the same information in a different way.'],
  'engineering-2': [1,'A charged battery stores energy the rover can use without sunlight, allowing it to work inside the cave.','A solar panel needs sunlight. Think about a way to store energy before the rover enters the cave.'],
  'history-2': [2,'Sharing evidence and listening to people with different skills helps the team choose a route together.','Each teammate has useful expertise. Which choice brings their evidence together and gives everyone a voice?']
};

function selectChoice(index) {
  const [answer, yes, no] = choices[`${activeMission.id}-${currentStep}`];
  missionContent.querySelectorAll('[data-choice]').forEach(button => {
    const selected = Number(button.dataset.choice) === index;
    button.classList.toggle('selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  feedback(index === answer ? yes : no, index === answer);
}

function showTravelTime(hours) {
  $('#hours-range').value = hours;
  $('#hours-range').style.setProperty('--range-filled', `${(hours - 1) * 20}%`);
  $('#hours-output').textContent = `${hours} ${hours === 1 ? 'hour' : 'hours'}`;
  $('#distance-value').textContent = `5 × ${hours} = ${5 * hours} km`;
  feedback(`At 5 kilometers per hour, the rover travels ${5 * hours} kilometers in ${hours} ${hours === 1 ? 'hour' : 'hours'}.`, true);
}

function showPatch(color) {
  const [, name] = patchColors.find(([value]) => value === color);
  $('#design-preview').style.background = color;
  $('#color-name').textContent = name;
  missionContent.querySelectorAll('[data-swatch]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.swatch === color));
  });
  feedback(color === '#e0c988'
    ? 'The white letters are harder to read on pale gold. Try a darker color to compare.'
    : 'The white letters stand out against this dark background.', true);
}

function showPartsFeedback() {
  const ready = fitted.size === roverParts.length;
  feedback(ready
    ? 'With all three parts fitted, the rover can move, collect energy, and observe its surroundings.'
    : `${fitted.size} of ${roverParts.length} parts fitted.`, ready);
}

function checkTimeline() {
  const correct = timeline.every((value, index) => value === index);
  feedback(correct
    ? 'The events are in chronological order. Later missions build on what earlier teams learned.'
    : 'Check the years. Place the earliest year first.', correct);
}

function checkFuel(value) {
  const correct = Number(value) === 24;
  feedback(correct
    ? 'The rover needs 24 liters because it uses 3 liters for each of the 8 kilometers.'
    : 'Multiply 3 liters per kilometer by 8 kilometers, then check your answer again.', correct);
}

function restoreActivity(mission, work) {
  const choice = work[`choice${currentStep}`];
  if (Number.isInteger(choice)) selectChoice(choice);

  if (currentStep === 1) {
    if (mission.id === 'math' && work.hours !== undefined) showTravelTime(work.hours);
    if (mission.id === 'art' && work.patch) showPatch(work.patch);
    if (mission.id === 'engineering' && work.parts) showPartsFeedback();
    if (mission.id === 'history') {
      renderTimeline();
      if (work.timelineChecked) checkTimeline();
    }
  }

  if (currentStep === 2 && mission.id === 'math') {
    $('#fuel-answer').value = work.fuel ?? '';
    if (work.fuelChecked) checkFuel(work.fuel);
  }
  if (currentStep === 2 && mission.id === 'reading') {
    const draft = work.reportDraft ?? work.report ?? '';
    $('#mission-report').value = draft;
    if (draft.trim() && draft.trim() === work.report) showReportSaved();
  }
}

function showReportSaved() {
  feedback(storageAvailable ? 'Your report is saved for your teacher to review.' : 'Your report is available for this visit only. This browser could not save it.', true);
}

function renderTimeline(focusEvent, direction) {
  $('#timeline-list').innerHTML = timeline.map((event,i)=>`<li class="timeline-item" data-timeline-index="${i}"><span class="drag-grip" data-grip aria-hidden="true"><svg viewBox="0 0 12 18"><path d="M3 3h.01M9 3h.01M3 9h.01M9 9h.01M3 15h.01M9 15h.01"/></svg></span><span class="timeline-label">${timelineEvents[event]}</span><button data-move="${i}" data-direction="-1" data-event="${event}" aria-label="Move ${timelineEvents[event].slice(0,4)} earlier" title="Move earlier" ${i === 0 ? 'disabled' : ''}>↑</button><button data-move="${i}" data-direction="1" data-event="${event}" aria-label="Move ${timelineEvents[event].slice(0,4)} later" title="Move later" ${i === timeline.length - 1 ? 'disabled' : ''}>↓</button></li>`).join('');
  if (focusEvent !== undefined) {
    const sameButton = $(`[data-event="${focusEvent}"][data-direction="${direction}"]`);
    const alternative = $(`[data-event="${focusEvent}"][data-direction="${-direction}"]`);
    (sameButton.disabled ? alternative : sameButton).focus();
  }
}

function moveTimeline(from, to, direction) {
  if (from === to) return;
  const [eventId] = timeline.splice(from, 1);
  timeline.splice(to, 0, eventId);
  saveWork({timeline: [...timeline], timelineChecked: false});
  renderTimeline(direction ? eventId : undefined, direction);
  feedback(`Event moved to position ${to + 1} of ${timeline.length}.`);
}

function clearTimelineDrag() {
  const drag = timelineDrag;
  timelineDrag = null;
  if (drag) {
    drag.row.classList.remove('dragging');
    if (drag.grip.hasPointerCapture(drag.pointerId)) drag.grip.releasePointerCapture(drag.pointerId);
  }
  missionContent.querySelectorAll('.drop-before,.drop-after').forEach(row=>row.classList.remove('drop-before','drop-after'));
}

missionContent.addEventListener('pointerdown', event => {
  const grip = event.target.closest('[data-grip]');
  if (!grip || event.button !== 0 || !event.isPrimary) return;
  event.preventDefault();
  clearTimelineDrag();
  const row = grip.closest('.timeline-item');
  timelineDrag = {grip, row, pointerId: event.pointerId, from: Number(row.dataset.timelineIndex)};
  grip.setPointerCapture(event.pointerId);
  row.classList.add('dragging');
});

function timelineDropPoint(event) {
  const list = $('#timeline-list');
  if (!list) return null;
  const rect = list.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) return null;
  const rows = [...list.children];
  const next = rows.findIndex(row => {
    const bounds = row.getBoundingClientRect();
    return event.clientY < bounds.top + bounds.height / 2;
  });
  const boundary = next === -1 ? rows.length : next;
  return {row: rows[Math.min(boundary, rows.length - 1)], after: next === -1, to: boundary - Number(timelineDrag.from < boundary)};
}

missionContent.addEventListener('pointermove', event => {
  if (timelineDrag?.pointerId !== event.pointerId) return;
  missionContent.querySelectorAll('.drop-before,.drop-after').forEach(row=>row.classList.remove('drop-before','drop-after'));
  const target = timelineDropPoint(event);
  if (target && target.to !== timelineDrag.from) target.row.classList.add(target.after ? 'drop-after' : 'drop-before');
});

missionContent.addEventListener('pointerup', event => {
  if (timelineDrag?.pointerId !== event.pointerId) return;
  const target = timelineDropPoint(event);
  const {from} = timelineDrag;
  clearTimelineDrag();
  if (target) moveTimeline(from, target.to);
});

for (const type of ['pointercancel','lostpointercapture']) {
  missionContent.addEventListener(type, event => {
    if (timelineDrag?.pointerId === event.pointerId) clearTimelineDrag();
  });
}
function completeMission() {
  const mission = activeMission;
  const fresh = !state[mission.id].completed;
  Object.assign(state[mission.id], {step: 2, completed: true});
  save();
  updateDashboard();
  const count = completedCount();
  if (fresh && count === missions.length) {
    missionDialog.close();
    showReward(mission);
    return;
  }

  const next = nextUnfinishedMission(mission);
  missionContent.innerHTML = `${header(mission)}
    <div class="dialog-body completion">
      <div class="earned-icon">${icon(mission.id)}</div>
      <h3 tabindex="-1" id="completion-title">${fresh ? 'You completed this mission' : 'You reviewed this mission'}</h3>
      <p class="badge-pill">${mission.badge} badge earned</p>
      <p>${mission.takeaway}</p>
      <p>You’ve earned ${count} of ${missions.length} subject badges.</p>
      ${next ? `<div class="next-subject" style="${theme(next)}">
        <span class="subject-icon">${icon(next.id)}</span>
        <div>
          <h4>Next subject: ${next.title}</h4>
          <p>${activityNames[next.id]}</p>
        </div>
        <button class="primary-button" data-action="next-mission" data-subject="${next.id}">
          ${state[next.id].step > 0 ? 'Continue' : 'Start'} ${next.title}
        </button>
      </div>` : ''}
      <div class="completion-buttons">
        <button class="secondary-button" data-action="close">Back to subjects</button>
        ${next ? '' : '<button class="primary-button" data-action="reward">View your certificate</button>'}
      </div>
    </div>`;
  missionDialog.scrollTop = 0;
  $('#completion-title').focus({preventScroll: true});
}

missionContent.addEventListener('click', event => {
  const button = event.target.closest('button'); if (!button || button.disabled) return;
  const m = activeMission;
  if (button.dataset.action === 'close') missionDialog.close();
  if (button.dataset.action === 'back') { currentStep--; renderStep(); }
  if (button.dataset.action === 'next' && currentPassed) {
    if (currentStep === 2) completeMission();
    else {
      currentStep++;
      state[m.id].step = Math.max(state[m.id].step, currentStep);
      save();
      updateDashboard();
      renderStep();
    }
  }
  if (button.dataset.step !== undefined) { currentStep = Number(button.dataset.step); renderStep(); }
  if (button.dataset.choice !== undefined) {
    const choice = Number(button.dataset.choice);
    saveWork({[`choice${currentStep}`]: choice});
    selectChoice(choice);
  }
  if (button.dataset.swatch) {
    saveWork({patch: button.dataset.swatch});
    showPatch(button.dataset.swatch);
  }
  if (button.dataset.part) {
    const part = button.dataset.part;
    if (fitted.has(part)) fitted.delete(part);
    else fitted.add(part);
    button.setAttribute('aria-pressed', String(fitted.has(part)));
    $('.part-state',button).textContent = fitted.has(part) ? '✓' : '+';
    saveWork({parts: [...fitted]});
    showPartsFeedback();
  }
  if (button.dataset.move !== undefined) {
    const from = Number(button.dataset.move), direction = Number(button.dataset.direction);
    moveTimeline(from, from + direction, direction);
  }
  if (button.dataset.action === 'check-timeline') {
    saveWork({timeline: [...timeline], timelineChecked: true});
    checkTimeline();
  }
  if (button.dataset.action === 'next-mission') {
    const id = button.dataset.subject;
    const next = state[id].completed ? nextUnfinishedMission(m) : missions.find(mission => mission.id === id);
    if (next) showMission(next.id);
    else {
      missionDialog.close();
      showReward();
    }
  }
  if (button.dataset.action === 'reward') {
    missionDialog.close();
    showReward();
  }
});
missionContent.addEventListener('input', event => {
  const {id, value} = event.target;
  if (id === 'hours-range') {
    const hours = Number(value);
    saveWork({hours});
    showTravelTime(hours);
  }
  if (id === 'mission-report') {
    saveWork({reportDraft: value});
    if (currentPassed) feedback('Save the report again when you’re done editing.');
    else $('#activity-feedback').hidden = true;
  }
  if (id === 'fuel-answer') {
    saveWork({fuel: value, fuelChecked: false});
    if (currentPassed) feedback('Check your updated answer before continuing.');
  }
});
missionContent.addEventListener('submit',event => {
  event.preventDefault();
  if(event.target.id === 'math-form') {
    const fuel = $('#fuel-answer').value;
    saveWork({fuel, fuelChecked: true});
    checkFuel(fuel);
  }
  if(event.target.id === 'report-form') {
    const value = $('#mission-report').value.trim();
    if (!value) {
      feedback('Write a response before saving your report.');
      return;
    }
    saveWork({report: value, reportDraft: value});
    showReportSaved();
  }
});

function infoHeader(title) {return `<div class="dialog-header"><h2 id="info-title" tabindex="-1">${title}</h2><button class="close-button" data-info-action="close" aria-label="Close dialog">×</button></div>`;}

const timelineEvents = [
  '1957 · Sputnik 1 becomes the first artificial satellite.',
  '1961 · Yuri Gagarin becomes the first human in space.',
  '1969 · Apollo 11 lands people on the Moon.',
  '2021 · Perseverance lands on Mars.'
];

function reviewEntries(mission) {
  const work = state[mission.id].work;
  const entries = [];
  if (work.hours !== undefined) entries.push(['Rover travel time', `${work.hours} h · ${work.hours * 5} km`]);
  if (work.fuel) entries.push([work.fuelChecked ? 'Fuel answer' : 'Fuel answer draft', `${work.fuel} liters`]);
  if (work.choice1 !== undefined) entries.push([mission.tryTitle, optionLabels[`${mission.id}-1`][work.choice1]]);
  if (work.patch) entries.push(['Mission patch background', patchColors.find(([color]) => color === work.patch)?.[1]]);
  if (work.parts) entries.push(['Parts fitted', roverParts.filter(part => work.parts.includes(part.id)).map(part => part.name).join(', ') || 'None']);
  if (work.timeline) entries.push(['Timeline order', work.timeline.map(index => timelineEvents[index]).join('\n')]);
  if (work.choice2 !== undefined) entries.push([mission.finalTitle, optionLabels[`${mission.id}-2`][work.choice2]]);
  if (work.report) entries.push(['Saved report', work.report]);
  if (work.reportDraft?.trim() && work.reportDraft.trim() !== work.report) entries.push(['Report draft', work.reportDraft]);
  return entries;
}

function showSavedWork() {
  const subjects = missions.map(mission => {
    const entries = reviewEntries(mission);
    if (!entries.length) return '';
    return `<details class="review-subject" style="${theme(mission)}" open>
      <summary>${mission.title}</summary>
      <dl>${entries.map(([label, value]) => `<dt>${escapeHTML(label)}</dt><dd>${escapeHTML(value)}</dd>`).join('')}</dl>
    </details>`;
  }).join('');
  infoContent.innerHTML = `${infoHeader('Saved student work')}
    <div class="info-body">
      <p>Review responses and drafts from this browser. Students sharing this browser share the same work.</p>
      ${subjects || '<p class="review-empty">There are no saved responses yet. Work appears here as students use the activities.</p>'}
      <button class="secondary-button" data-info-action="guide">Back to teacher’s guide</button>
    </div>`;
  $('[data-info-action="close"]', infoContent).focus();
}

function selectFilter(filter) {
  activeFilter = filter;
  document.querySelectorAll('[data-filter]').forEach(button => {
    const selected = button.dataset.filter === filter;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
}

function clearProgress() {
  clearTimelineDrag();
  state = normalizeState();
  activeMission = null;
  currentStep = 0;
  currentPassed = false;
  fitted = new Set();
  timeline = [2, 0, 3, 1];
  if (missionDialog.open) missionDialog.close();
  if (infoDialog.open) infoDialog.close();
  missionContent.replaceChildren();
  infoContent.replaceChildren();
  selectFilter('all');
  updateDashboard();
}

function resetProgress() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    storageAvailable = true;
  } catch {
    storageAvailable = false;
  }
  clearProgress();
  $('#missions-title').focus();
  toast(storageAvailable
    ? 'All six missions are ready to start again. Saved work and badges were cleared.'
    : 'Missions restarted for this visit. The browser could not clear its saved data.');
}
function showTeacherGuide() {
  infoContent.innerHTML = `${infoHeader('Teacher’s guide')}<div class="info-body"><p>Each lesson takes about 8 to 12 minutes. Students in grades 3 to 6 can work alone or in pairs.</p><button class="primary-button" data-info-action="review">Saved student work</button><ol><li>Begin by asking: “What kinds of people does a space mission need?” Let students choose a subject or assign one to each group.</li><li>Read the Discover step together, work through the activity, and complete the final challenge. Students can retry without penalties.</li><li>Afterwards, ask each group to explain how their subject helps a different subject. Compare the six badge takeaways.</li><li>To combine the subjects, plan a paper rover mission: calculate a route, write a report, draw a map, choose equipment, and agree on a plan.</li></ol><p>Saved student work includes drafts and answers from this browser.</p><div class="reset-row"><p>Clear all responses and badges to start the six missions again.</p><button class="secondary-button" data-info-action="reset">Start over</button></div><div id="reset-confirmation" hidden><p>Clear all six missions, including drafts, answers, reports, and badges in this browser? This cannot be undone.</p><button class="secondary-button" data-info-action="cancel-reset">Keep progress</button> <button class="check-button" data-info-action="confirm-reset">Clear all mission data</button></div></div>`;
  if (!infoDialog.open) infoDialog.showModal();
  else $('[data-info-action="review"]', infoContent).focus();
}
function showBadges() {
  const count = completedCount();
  const earnedReward = count === missions.length;
  infoContent.innerHTML = `${infoHeader('Subject badges')}
    <div class="info-body" id="badge-collection">
      <p>${earnedReward ? 'You earned all six badges and unlocked your Space Explorer Certificate.' : `You’ll earn a Space Explorer Certificate when you finish all six missions.`}</p>
      <div class="badge-grid">
        ${missions.map(mission => `<div class="collected-badge ${state[mission.id].completed ? '' : 'locked'}" style="${theme(mission)}">
          <div class="subject-icon">${icon(mission.id)}</div>
          <strong>${mission.badge}</strong>
          <span>${state[mission.id].completed ? '✓ Earned' : 'Not yet earned'}</span>
        </div>`).join('')}
      </div>
      ${earnedReward ? '<button class="primary-button" data-info-action="reward">View your certificate</button>' : '<button class="primary-button" data-info-action="explore">Choose a subject</button>'}
    </div>`;
  infoDialog.scrollTop = 0;
  if (!infoDialog.open) infoDialog.showModal();
  $('#info-title').focus();
}

function showReward(lastMission) {
  if (completedCount() !== missions.length) return;
  infoContent.innerHTML = `${infoHeader('All six missions completed')}
    <div class="info-body reward-view">
      ${lastMission ? `<p>You earned the ${lastMission.badge} badge and finished all six subjects.</p>` : ''}
      <div class="reward-sheet">
        <div class="reward-seal" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m12 1 3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill="currentColor"/></svg></div>
        <h3>Space Explorer Certificate</h3>
        <p>Awarded for completing all six space missions</p>
        <div class="reward-name"><span>Explorer’s name</span></div>
        <ul class="reward-subjects">
          ${missions.map(mission => `<li style="${theme(mission)}">
            <span class="subject-icon">${icon(mission.id)}</span>
            <span>${mission.title}</span>
          </li>`).join('')}
        </ul>
      </div>
      <div class="completion-buttons">
        <button class="secondary-button" data-info-action="badges">See your badges</button>
        <button class="primary-button" data-info-action="print-reward">Print certificate</button>
      </div>
    </div>`;
  infoDialog.scrollTop = 0;
  if (!infoDialog.open) infoDialog.showModal();
  $('#info-title').focus();
}

infoContent.addEventListener('click',event => {
  const action = event.target.closest('button')?.dataset.infoAction;
  if(action === 'close') infoDialog.close();
  if(action === 'review') showSavedWork();
  if(action === 'guide') showTeacherGuide();
  if(action === 'badges') showBadges();
  if(action === 'reward') showReward();
  if(action === 'print-reward') window.print();
  if(action === 'explore') {infoDialog.close();$('#missions').scrollIntoView({behavior:'smooth'});}
  if(action === 'reset') {$('#reset-confirmation').hidden = false;$('[data-info-action="cancel-reset"]').focus();}
  if(action === 'cancel-reset') {$('#reset-confirmation').hidden = true;$('[data-info-action="reset"]').focus();}
  if(action === 'confirm-reset') resetProgress();
});
let toastTimer;
function toast(message) {clearTimeout(toastTimer);$('#toast').textContent=message;$('#toast').classList.add('visible');toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),4000);}
$('#mission-grid').addEventListener('click',event=>{const card=event.target.closest('[data-mission]');if(card)showMission(card.dataset.mission);});
$('.filters').addEventListener('click',event=>{
  const button=event.target.closest('[data-filter]');if(!button)return;
  selectFilter(button.dataset.filter);
  renderCards();
});
missionDialog.addEventListener('close', () => {
  clearTimelineDrag();
  if (!infoDialog.open && activeMission) {
    ($(`[data-mission="${activeMission.id}"]`) || $('#missions-title')).focus({preventScroll:true});
  }
});
$('#teacher-button').addEventListener('click',showTeacherGuide);
$('#badges-button').addEventListener('click',showBadges);
$('#reward-button').addEventListener('click', () => showReward());
for(const dialog of [missionDialog,infoDialog]) dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
window.addEventListener('storage', event => {
  if (event.storageArea !== localStorage || (event.key !== STORAGE_KEY && event.key !== null)) return;
  if (localStorage.getItem(STORAGE_KEY) === null) {
    clearProgress();
    return;
  }
  const next = readState();
  const activeChanged = missionDialog.open && activeMission
    && JSON.stringify(state[activeMission.id]) !== JSON.stringify(next[activeMission.id]);
  state = next;
  updateDashboard();
  if (activeChanged) {
    clearTimelineDrag();
    const {work, step} = state[activeMission.id];
    currentStep = Math.min(currentStep, step);
    fitted = new Set(work.parts ?? []);
    timeline = [...(work.timeline ?? [2,0,3,1])];
    renderStep();
  }
  if (infoDialog.open && $('[data-info-action="guide"]', infoContent)) showSavedWork();
  if (infoDialog.open && $('#badge-collection')) showBadges();
});
updateDashboard();
