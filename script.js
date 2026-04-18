// HOT WORDS 
const HOT_WORDS_RAW = [
  // Original core
  'hate','stupid','idiot','moron','always','never','worst','horrible',
  'disgusting','pathetic','useless','lazy','selfish','fault','blame',
  'liar','lying','ridiculous','insane','crazy','unfair','terrible',
  'awful','wrong','shut up','don\'t care','whatever','sick of','fed up',
  'can\'t stand','ruin','ruined','destroy','destroyed','failure',
  'disappointing','embarrassing','childish','immature','toxic','abuse',
  'abusive','manipulative','controlling','disrespect','disrespectful',

  // Everyday negative words 
  'bad','horrible','mean','nasty','rude','annoying','irritating','frustrating',
  'upset','angry','mad','furious','livid','bitter','resentful','hurt',
  'offended','bothered','uncomfortable','unhappy','miserable',
  'depressed','stressed','overwhelmed','exhausted','drained','tired of',
  'sick','bored','over it','done with','problem','issues','issue',
  'complain','complaining','whining','whine','nag','nagging',
  'overreacting','sensitive','emotional','irrational','unreasonable',
  'difficult','impossible','unbearable','intolerable','unacceptable',
  'unbelievable','outrageous','absurd','pointless',
  'waste','wasting','wasted',
  'not okay','not fine','not good','not right','not fair',
  'too much','enough','had enough','can\'t take','can\'t deal',
  'enough is enough','last straw','breaking point','at my limit',

  // Mild everyday expressions that carry heat in context
  'terrible','horrible','awful','dreadful','lousy','poor','pathetic',
  'weak','lame','sad','pitiful','shameful','disgraceful','shameless',
  'careless','thoughtless','clueless','oblivious','ignorant','dense',
  'slow','incompetent','incapable','hopeless','useless','worthless',
  'pointless','meaningless','senseless','mindless','brainless',
  'ridiculous','absurd','nonsense','garbage','trash','rubbish',
  'junk','crap','mess','disaster','catastrophe','nightmare','chaos',

  // Insults & personal attacks
  'dumbass','jerk','loser','coward','narcissist','psycho','delusional',
  'worthless','clown','joke','hypocrite',
  'arrogant','entitled','self-centered','egotistical',
  'spineless','backstabber','two-faced','fake','phony','fraud',
  'imbecile','fool','buffoon','dimwit','halfwit','nitwit',
  'blockhead','numbskull','airhead','bonehead','knucklehead','meathead',
  'jackass','creep','weirdo','deadbeat','scumbag',
  'lowlife','slimeball','rat','snake','worm','pest','nuisance',
  'brat','bully','thug','menace','monster',

  // Absolute / catastrophizing language
  'every time','all the time','not once','not ever','constantly','forever',
  'nothing ever','everything is','nobody','everyone knows','clearly',
  'obviously','you always','you never','you literally','always do this',
  'never listen','always wrong','never right','totally wrong','completely wrong',
  'absolutely wrong','entirely your fault','always your fault','never helps',
  'always late','never on time','always the same','nothing changes',
  'never changes','always like this','typical','as usual','of course',
  'predictably','no surprise','same old','here we go again',
  'every single time','without fail','time and again','over and over',

  // Dismissiveness & minimizing
  'move on','get over it','calm down','relax','chill out',
  'you\'re overreacting','stop being','grow up','man up',
  'deal with it','just drop it','forget it','let it go',
  'not a big deal','not that serious','stop making it','making it up',
  'stop exaggerating','exaggerating','blowing it out','out of proportion',
  'making a scene','creating drama','attention seeking','for attention',
  'playing victim','victim card','pity party',
  'suck it up','toughen up','get a grip','pull yourself together',
  'stop crying','crying about','crybaby','weak','soft',

  // Blame & accusation
  'your fault','you caused','you started','you made me','because of you',
  'thanks to you','you broke','you ruined','you destroyed','you failed',
  'you never listen','you don\'t care','you don\'t understand',
  'you did this','this is on you','look what you did','see what you did',
  'you brought this','you asked for it','you deserve this',
  'admit it','just admit','you know you did','you know what you did',
  'don\'t deny','stop denying','stop lying','stop making excuses',
  'excuses','always excuses','full of excuses','nothing but excuses',

  // Threats & ultimatums
  'i\'m done','we\'re done','it\'s over','i\'m leaving','don\'t talk to me',
  'stay away','don\'t bother','i give up','i quit','i\'m out',
  'walking away','done talking','not talking','silent treatment',
  'find someone else','replace you','don\'t need you','better off without',
  'without you','leave you','cut you off','block you','done with you',
  'last chance','final warning','one more time','that\'s it',

  // Contempt & degradation
  'beneath me','despicable','vile','revolting','repulsive',
  'disgrace','embarrassment','disappointment','sad excuse',
  'waste of space','waste of time','waste of breath','can\'t stand you',
  'hate being around','hate talking','hate dealing','can\'t look at',
  'sick of seeing','sick of hearing','don\'t want to','never want to',

  // Hostility & aggression
  'back off','get out','leave me alone','mind your own','butt out',
  'none of your business','who asked you','go to hell',
  'screw you','screw this','get lost','get away','get out of my',
  'stay out','out of my life','out of my face','in my face',
  'pushing me','pushing my buttons','testing me','trying me',
  'picking a fight','starting something','want to fight','looking for trouble',

  // Gaslighting phrases
  'that never happened','you imagined','you\'re making things up',
  'you\'re paranoid','stop twisting','you\'re confused','you misunderstood',
  'that\'s not what i said','you heard wrong','you\'re remembering wrong',
  'you\'re being crazy','you\'re acting crazy','you\'re unstable',
  'nobody believes you','nobody agrees with you',
  'ask anyone','see what they say',

  // Passive aggression
  'fine','sure','great','wow','really','interesting','noted','good for you',
  'must be nice','if you say so','whatever you think','do what you want',
  'go ahead','be my guest','don\'t let me stop you','suit yourself',
  'of course you would','typical you','so like you','exactly what i expected',
  'knew you would','knew it','called it','no wonder','figures',
  'how convenient','how surprising','i\'m shocked','totally shocked',

  // Comparison & shaming
  'everyone else','other people','normal people','most people','real friends',
  'real family','a real partner','unlike you',
  'compared to you','at least they','they would never','they always',
  'even they','look at them','why can\'t you','why won\'t you','why don\'t you',
  'be more like','nothing like',

  // Sarcasm markers
  'oh sure','oh right','oh great','oh perfect','oh wonderful','oh fantastic',
  'congratulations','bravo','well done','good job','nice one',
  'thanks a lot','thanks for nothing','thanks for that','appreciate it',
  'how thoughtful','how helpful','what a surprise','big surprise',

  // Workplace-specific
  'unprofessional','your mess','clean up your','fix your',
  'your mistake','take responsibility','irresponsible',
  'negligent','sloppy','amateur','rookie mistake',
  'anyone could see','obvious mistake','how do you not','how could you',
  'unacceptable performance','below standard','not good enough',
  'falling short','missing the mark','dropped the ball',

  // Family-specific
  'disappointed in you','expected better','just like your','just like him',
  'just like her','ungrateful','spoiled','don\'t deserve','after everything',
  'i sacrificed','you owe me','this family','tearing this family',
  'ruining this family','embarrassing this family','what will people think',
  'what will they say','the neighbors','everyone will know',
  'i raised you better','i taught you better','where did i go wrong',
  'failed as a parent','failed as a partner','let everyone down',

  // Relationship-specific
  'don\'t love','never loved','stopped caring','don\'t care about me',
  'never cared','cheating','cheated','unfaithful','can\'t trust',
  'don\'t trust','trust issues','lied to me','always lying','keep lying',
  'secrets','hiding','sneaking',
  'behind my back','going behind','betrayed','betrayal','broke my trust',
  'don\'t respect me','no respect','never respected',
];

// Deduplicate
const HOT_WORDS = [...new Set(HOT_WORDS_RAW)];

// HEAT LEVELS 
const HEAT_LEVELS = [
  { score: 0,  label: 'Calm',    color: '#528ad6' },
  { score: 15, label: 'Mild',    color: '#d6c452' },
  { score: 35, label: 'Warm',    color: '#e09052' },
  { score: 55, label: 'Hot',     color: '#e06060' },
  { score: 75, label: 'Blazing', color: '#e04444' },
];

// MODE METADATA 
const MODE_META = {
  personal:    { label: 'Personal',    context: 'a personal relationship (partner, close friend)' },
  workplace:   { label: 'Workplace',   context: 'a professional workplace context (colleague, manager, or client)' },
  family:      { label: 'Family',      context: 'a family relationship (parent, sibling, or in-law)' },
  online:      { label: 'Online',      context: 'an online or social media dispute' },
  negotiation: { label: 'Negotiation', context: 'a business negotiation or formal dispute resolution' },
  general:     { label: 'General',     context: 'a general interpersonal conflict' },
};

// DOM REFS 
const btnStart        = document.getElementById('btnStart');
const btnModeNext     = document.getElementById('btnModeNext');
const btnCool         = document.getElementById('btnCool');
const btnReset        = document.getElementById('btnReset');
const btnExport       = document.getElementById('btnExport');
const btnShare        = document.getElementById('btnShare');
const btnHistory      = document.getElementById('btnHistory');
const historyClose    = document.getElementById('historyClose');
const historyClearBtn = document.getElementById('historyClearBtn');
const drawerBackdrop  = document.getElementById('drawerBackdrop');
const historyDrawer   = document.getElementById('historyDrawer');
const historyList     = document.getElementById('historyList');
const historyCount    = document.getElementById('historyCount');
const toastContainer  = document.getElementById('toastContainer');
const intro           = document.getElementById('intro');
const modeSection     = document.getElementById('modeSection');
const inputSection    = document.getElementById('inputSection');
const outputSection   = document.getElementById('outputSection');
const stepper         = document.getElementById('stepper');
const sideAEl         = document.getElementById('sideA');
const sideBEl         = document.getElementById('sideB');
const countA          = document.getElementById('countA');
const countB          = document.getElementById('countB');
const heatLabelA      = document.getElementById('heatLabelA');
const heatLabelB      = document.getElementById('heatLabelB');
const heatA           = document.getElementById('heatA');
const heatB           = document.getElementById('heatB');
const tempFill        = document.getElementById('tempFill');
const tempMarker      = document.getElementById('tempMarker');
const tempReading     = document.getElementById('tempReading');
const outputTextA     = document.getElementById('outputTextA');
const outputTextB     = document.getElementById('outputTextB');
const commonGroundText= document.getElementById('commonGroundText');
const bridgeCard      = document.getElementById('bridgeCard');
const bridgeText      = document.getElementById('bridgeText');
const tipsRow         = document.getElementById('tipsRow');
const ringFill        = document.getElementById('ringFill');
const scoreNumber     = document.getElementById('scoreNumber');
const scoreLabel      = document.getElementById('scoreLabel');
const btnLoadingEl    = btnCool.querySelector('.btn-loading');
const btnTextEl       = btnCool.querySelector('.btn-text');

// STATE 
let lastResult      = null;
let selectedMode    = 'personal';
let currentStep     = 0;
let typewriterAbort = false;

// HISTORY 
const HISTORY_KEY = 'ac_history_v2';

function loadHistory() {
  try { return JSON.parse(localStorage.getItem(HISTORY_KEY)) || []; }
  catch { return []; }
}

function saveHistory(sessions) {
  try { localStorage.setItem(HISTORY_KEY, JSON.stringify(sessions.slice(0, 20))); }
  catch {}
}

function addToHistory(entry) {
  const sessions = loadHistory();
  sessions.unshift({ ...entry, id: Date.now() });
  saveHistory(sessions);
  renderHistoryList();
  updateHistoryCount();
}

function updateHistoryCount() {
  const n = loadHistory().length;
  if (n > 0) {
    historyCount.textContent = n;
    historyCount.hidden = false;
  } else {
    historyCount.hidden = true;
  }
}

function renderHistoryList() {
  const sessions = loadHistory();
  if (!sessions.length) {
    historyList.innerHTML = '<p class="history-empty">No sessions yet. Cool your first argument to see it here.</p>';
    return;
  }
  historyList.innerHTML = sessions.map(s => `
    <div class="history-item" data-id="${s.id}" role="button" tabindex="0"
         aria-label="Load session from ${new Date(s.id).toLocaleDateString()}">
      <div class="history-item-meta">
        <span class="history-item-mode">${(MODE_META[s.mode] || MODE_META.general).label}</span>
        <span class="history-item-time">${formatTime(s.id)}</span>
      </div>
      <div class="history-item-preview">${escapeHtml(s.textA.slice(0, 100))}…</div>
      <div class="history-item-score">🌡 ${s.score}° intensity</div>
    </div>
  `).join('');

  historyList.querySelectorAll('.history-item').forEach(item => {
    item.addEventListener('click', () => loadSessionFromHistory(+item.dataset.id));
    item.addEventListener('keydown', e => { if (e.key === 'Enter') loadSessionFromHistory(+item.dataset.id); });
  });
}

function loadSessionFromHistory(id) {
  const session = loadHistory().find(s => s.id === id);
  if (!session) return;
  closeHistoryDrawer();
  selectedMode = session.mode;
  const radio = document.querySelector(`input[name="conflictMode"][value="${session.mode}"]`);
  if (radio) radio.checked = true;
  updateModeCards();
  sideAEl.value = session.textA;
  sideBEl.value = session.textB;
  onInput(sideAEl, countA, heatA, heatLabelA);
  onInput(sideBEl, countB, heatB, heatLabelB);
  renderOutput(session.result, session.score);
  goToStep(3);
  showToast('Session loaded', 'info', '🕐');
}

function formatTime(ts) {
  const d    = new Date(ts);
  const now  = new Date();
  const diff = (now - d) / 1000;
  if (diff < 60)    return 'just now';
  if (diff < 3600)  return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return d.toLocaleDateString();
}

function escapeHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// TOAST SYSTEM 
function showToast(message, type = 'info', icon = 'ℹ') {
  const t = document.createElement('div');
  t.className = `toast toast-${type}`;
  t.innerHTML = `<span class="toast-icon" aria-hidden="true">${icon}</span><span>${message}</span>`;
  toastContainer.appendChild(t);
  setTimeout(() => {
    t.classList.add('toast-exit');
    t.addEventListener('animationend', () => t.remove());
  }, 3200);
}

// HISTORY DRAWER
function openHistoryDrawer() {
  renderHistoryList();
  historyDrawer.classList.add('open');
  historyDrawer.removeAttribute('aria-hidden');
  drawerBackdrop.classList.remove('hidden');
  btnHistory.setAttribute('aria-expanded', 'true');
  historyClose.focus();
}

function closeHistoryDrawer() {
  historyDrawer.classList.remove('open');
  historyDrawer.setAttribute('aria-hidden', 'true');
  drawerBackdrop.classList.add('hidden');
  btnHistory.setAttribute('aria-expanded', 'false');
  btnHistory.focus();
}

btnHistory.addEventListener('click', openHistoryDrawer);
historyClose.addEventListener('click', closeHistoryDrawer);
drawerBackdrop.addEventListener('click', closeHistoryDrawer);
historyClearBtn.addEventListener('click', () => {
  saveHistory([]);
  renderHistoryList();
  updateHistoryCount();
  showToast('History cleared', 'info', '🗑');
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && historyDrawer.classList.contains('open')) closeHistoryDrawer();
});

// STEPPER 
function goToStep(step) {
  currentStep = step;
  stepper.setAttribute('aria-valuenow', step);

  stepper.querySelectorAll('.step').forEach(el => {
    const n = +el.dataset.step;
    el.classList.toggle('active', n === step);
    el.classList.toggle('done',   n < step);
  });
  stepper.querySelectorAll('.step-line').forEach((el, i) => {
    el.classList.toggle('done', i + 1 < step);
  });

  if (step === 0) {
    stepper.classList.add('hidden');
    intro.classList.remove('hidden');
    modeSection.classList.add('hidden');
    inputSection.classList.add('hidden');
    outputSection.classList.add('hidden');
  } else if (step === 1) {
    stepper.classList.remove('hidden');
    intro.classList.add('hidden');
    modeSection.classList.remove('hidden');
    inputSection.classList.add('hidden');
    outputSection.classList.add('hidden');
    modeSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else if (step === 2) {
    stepper.classList.remove('hidden');
    modeSection.classList.add('hidden');
    inputSection.classList.remove('hidden');
    outputSection.classList.add('hidden');
    inputSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    sideAEl.focus();
  } else if (step === 3) {
    stepper.classList.remove('hidden');
    inputSection.classList.add('hidden');
    outputSection.classList.remove('hidden');
    outputSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// MODE CARD SELECTION 
function updateModeCards() {
  document.querySelectorAll('.mode-card').forEach(card => {
    const radio = card.querySelector('input[type="radio"]');
    card.setAttribute('aria-checked', radio.checked ? 'true' : 'false');
  });
}

document.querySelectorAll('.mode-card input').forEach(radio => {
  radio.addEventListener('change', () => {
    selectedMode = radio.value;
    updateModeCards();
  });
});

// HEAT SCORING 
function heatScore(text) {
  if (!text.trim()) return 0;
  const lower = text.toLowerCase();
  let score = 0;

  HOT_WORDS.forEach(w => {
    // Escape regex special chars; handle smart quotes
    const escaped  = w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/'/g, "[''']");
    // Only use \b for single words — multi-word phrases don't need it
    const boundary = /\s/.test(w) ? '' : '\\b';
    const re = new RegExp(`${boundary}${escaped}${boundary}`, 'gi');
    const matches = lower.match(re);
    if (matches) score += matches.length * 12;
  });

  // Caps ratio adds heat
  const caps    = (text.match(/[A-Z]/g) || []).length;
  const letters = (text.match(/[a-zA-Z]/g) || []).length;
  if (letters > 10) score += Math.floor((caps / letters) * 40);

  // Punctuation heat
  score += (text.match(/!/g)   || []).length * 4;
  score += (text.match(/\?/g)  || []).length * 2;
  score += (text.match(/\.{3,}/g) || []).length * 3;  // ellipses = passive aggression
  score += (text.match(/[A-Z]{3,}/g) || []).length * 6; // ALL CAPS WORDS

  return Math.min(score, 100);
}

function heatLevel(score) {
  let level = HEAT_LEVELS[0];
  for (const l of HEAT_LEVELS) { if (score >= l.score) level = l; }
  return level;
}

function updateHeatUI(score, dotEl, labelEl) {
  const level = heatLevel(score);
  const dot   = dotEl.querySelector('.heat-dot');
  dot.style.background  = level.color;
  dot.style.boxShadow   = `0 0 8px ${level.color}`;
  labelEl.textContent   = level.label;
  labelEl.style.color   = level.color;
}

function updateTempBar(scoreA, scoreB) {
  const avg   = Math.round((scoreA + scoreB) / 2);
  const color = heatLevel(avg).color;
  tempFill.style.width          = avg + '%';
  tempMarker.style.left         = avg + '%';
  tempMarker.style.borderColor  = color;
  tempMarker.style.boxShadow    = `0 0 8px ${color}`;
  tempReading.textContent       = avg + '°';
  tempReading.style.color       = color;
}

// TEXTAREA LISTENERS 
function onInput(textarea, countEl, heatDotEl, heatLabelEl) {
  const val   = textarea.value;
  const score = heatScore(val);
  countEl.textContent = val.length;
  updateHeatUI(score, heatDotEl, heatLabelEl);
  updateTempBar(heatScore(sideAEl.value), heatScore(sideBEl.value));
  checkEnableButton();
}

sideAEl.addEventListener('input', () => onInput(sideAEl, countA, heatA, heatLabelA));
sideBEl.addEventListener('input', () => onInput(sideBEl, countB, heatB, heatLabelB));

function checkEnableButton() {
  const a = sideAEl.value.trim();
  const b = sideBEl.value.trim();
  btnCool.disabled = !(a.length > 10 && b.length > 10);
}

// KEYBOARD SHORTCUT
document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
    if (currentStep === 2 && !btnCool.disabled) btnCool.click();
  }
});

// FLOW: BEGIN 
btnStart.addEventListener('click', () => {
  intro.style.animation = 'fade-up 0.4s ease reverse both';
  setTimeout(() => goToStep(1), 350);
});

// FLOW: MODE - INPUT 
btnModeNext.addEventListener('click', () => {
  const checked = document.querySelector('input[name="conflictMode"]:checked');
  if (checked) selectedMode = checked.value;
  goToStep(2);
});

// FLOW: COOL IT DOWN 
btnCool.addEventListener('click', async () => {
  const textA = sideAEl.value.trim();
  const textB = sideBEl.value.trim();
  if (!textA || !textB) return;

  btnTextEl.classList.add('hidden');
  btnLoadingEl.classList.remove('hidden');
  btnCool.disabled    = true;
  typewriterAbort     = false;

  const score = Math.round((heatScore(textA) + heatScore(textB)) / 2);

  try {
    const result = await callCoolerAPI(textA, textB, selectedMode);
    lastResult = { textA, textB, mode: selectedMode, score, result };
    addToHistory({ textA, textB, mode: selectedMode, score, result });
    renderOutput(result, score);
    goToStep(3);
  } catch (err) {
    console.error(err);
    showToast('Something went wrong. Please try again.', 'error', '⚠');
  } finally {
    btnTextEl.classList.remove('hidden');
    btnLoadingEl.classList.add('hidden');
    btnCool.disabled = false;
  }
});

// API KEY MANAGEMENT
function getApiKey() {
  let key = sessionStorage.getItem('ac_api_key');
  if (!key) {
    key = prompt('Enter your Anthropic API key (starts with sk-):\n\nGet one at https://console.anthropic.com');
    if (!key || !key.trim().startsWith('sk-')) {
      throw new Error('No valid API key provided.');
    }
    sessionStorage.setItem('ac_api_key', key.trim());
  }
  return key.trim();
}

// API CALL 
async function callCoolerAPI(sideA, sideB, mode) {
  const apiKey = getApiKey();
  const modeCtx = (MODE_META[mode] || MODE_META.general).context;

  const systemPrompt = `You are a certified conflict de-escalation specialist and communication therapist with expertise in Nonviolent Communication (NVC). Your role is to take emotionally charged text from two sides of a conflict and rewrite it in a calm, assertive, and non-accusatory tone.

Context: This is ${modeCtx}.

Rules:
- Preserve the core feelings and genuine needs — do not erase real concerns
- Remove blame, accusations, insults, and inflammatory language
- Use "I feel / I need / I would like" framing where appropriate
- Be concise and authentic — not clinical or robotic
- For workplace conflicts, maintain professional formality
- For personal/family conflicts, retain emotional warmth
- Find the genuine common ground between both perspectives
- The "bridge" is a single opening line either party could say to begin a real conversation
- Suggest 3 brief, specific de-escalation tips tailored to this exact conflict

Respond ONLY with a valid JSON object, no markdown fences, no extra text:
{
  "reframedA": "...",
  "reframedB": "...",
  "bridge": "...",
  "commonGround": "...",
  "tips": [
    { "title": "...", "body": "..." },
    { "title": "...", "body": "..." },
    { "title": "...", "body": "..." }
  ]
}`;

  const userPrompt = `Side A says:\n"${sideA}"\n\nSide B says:\n"${sideB}"`;

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1200,
      system: systemPrompt,
      messages: [{ role: 'user', content: userPrompt }]
    })
  });

  if (!response.ok) {
    // If key was wrong, clear it so user is prompted again next time
    if (response.status === 401) {
      sessionStorage.removeItem('ac_api_key');
      throw new Error('Invalid API key — please try again.');
    }
    throw new Error(`API error: ${response.status}`);
  }

  const data  = await response.json();
  const raw   = data.content.map(b => b.text || '').join('');
  const clean = raw.replace(/```json|```/g, '').trim();
  return JSON.parse(clean);
}

// RENDER OUTPUT 
function renderOutput({ reframedA, reframedB, bridge, commonGround, tips }, score) {
  outputTextA.textContent     = '';
  outputTextB.textContent     = '';
  commonGroundText.textContent= '';
  bridgeText.textContent      = '';
  tipsRow.innerHTML           = '';
  bridgeCard.classList.add('hidden');

  animateScoreRing(score);

  typewrite(outputTextA, reframedA, 0, () => {
    typewrite(outputTextB, reframedB, 0, () => {
      if (bridge) {
        bridgeCard.classList.remove('hidden');
        typewrite(bridgeText, bridge, 0, () => {
          typewrite(commonGroundText, commonGround, 0, () => renderTips(tips));
        });
      } else {
        typewrite(commonGroundText, commonGround, 0, () => renderTips(tips));
      }
    });
  });
}

function typewrite(el, text, i, onDone) {
  if (typewriterAbort) { el.textContent = text; if (onDone) onDone(); return; }
  el.classList.add('typewriter-cursor');
  if (i <= text.length) {
    el.textContent = text.slice(0, i);
    setTimeout(() => typewrite(el, text, i + 1, onDone), 12);
  } else {
    el.classList.remove('typewriter-cursor');
    if (onDone) onDone();
  }
}

function renderTips(tips) {
  tipsRow.innerHTML = '';
  (tips || []).forEach((tip, idx) => {
    const chip = document.createElement('div');
    chip.className = 'tip-chip';
    chip.innerHTML = `<strong>${escapeHtml(tip.title)}</strong>${escapeHtml(tip.body)}`;
    tipsRow.appendChild(chip);
    setTimeout(() => chip.classList.add('revealed'), idx * 120);
  });
}

// SCORE RING ANIMATION 
function animateScoreRing(score) {
  const circumference = 201;
  const offset = circumference - (score / 100) * circumference;
  const color  = heatLevel(score).color;

  scoreNumber.textContent           = score;
  ringFill.style.strokeDashoffset   = circumference; // reset first
  ringFill.style.stroke             = color;

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      ringFill.style.strokeDashoffset = offset;
    });
  });

  scoreLabel.textContent  = heatLevel(score).label;
  scoreLabel.style.color  = color;
  scoreNumber.style.color = color;
}

// COPY BUTTONS 
document.querySelectorAll('.btn-copy').forEach(btn => {
  btn.addEventListener('click', () => {
    const text = document.getElementById(btn.dataset.target)?.textContent || '';
    navigator.clipboard.writeText(text).then(() => {
      const orig = btn.innerHTML;
      btn.innerHTML = '✓ Copied';
      btn.classList.add('copied');
      showToast('Copied to clipboard', 'success', '✓');
      setTimeout(() => { btn.innerHTML = orig; btn.classList.remove('copied'); }, 2000);
    }).catch(() => showToast('Copy failed — try selecting text manually', 'error', '⚠'));
  });
});

// SHARE LINK 
btnShare.addEventListener('click', () => {
  if (!lastResult) return;
  try {
    const payload = {
      a: lastResult.textA.slice(0, 500),
      b: lastResult.textB.slice(0, 500),
      m: lastResult.mode,
    };
    const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
    const url = `${location.origin}${location.pathname}#share=${encoded}`;
    navigator.clipboard.writeText(url).then(() => showToast('Share link copied!', 'success', '🔗'));
  } catch {
    showToast('Could not generate share link', 'error', '⚠');
  }
});

// HANDLE SHARE LINK ON LOAD 
function handleShareLink() {
  const hash = location.hash;
  if (!hash.startsWith('#share=')) return;
  try {
    const payload = JSON.parse(decodeURIComponent(escape(atob(hash.slice(7)))));
    if (payload.a && payload.b) {
      selectedMode = payload.m || 'general';
      const radio = document.querySelector(`input[name="conflictMode"][value="${selectedMode}"]`);
      if (radio) radio.checked = true;
      updateModeCards();
      sideAEl.value = payload.a;
      sideBEl.value = payload.b;
      onInput(sideAEl, countA, heatA, heatLabelA);
      onInput(sideBEl, countB, heatB, heatLabelB);
      goToStep(2);
      showToast('Shared conflict loaded — review and cool it down!', 'info', '🔗');
    }
  } catch { /* silently ignore malformed share links */ }
}

// RESET 
btnReset.addEventListener('click', () => {
  typewriterAbort = true;
  sideAEl.value   = '';
  sideBEl.value   = '';
  countA.textContent = '0';
  countB.textContent = '0';
  heatLabelA.textContent = 'Neutral';
  heatLabelB.textContent = 'Neutral';
  outputTextA.textContent      = '';
  outputTextB.textContent      = '';
  commonGroundText.textContent = '';
  bridgeText.textContent       = '';
  bridgeCard.classList.add('hidden');
  tipsRow.innerHTML            = '';
  tempFill.style.width         = '0%';
  tempMarker.style.left        = '0%';
  tempReading.textContent      = '–°';
  ringFill.style.strokeDashoffset = '201';
  scoreNumber.textContent      = '–';
  scoreLabel.textContent       = 'Intensity';
  scoreNumber.style.color      = '';
  scoreLabel.style.color       = '';
  lastResult                   = null;
  location.hash                = '';
  checkEnableButton();
  goToStep(1);
});

// EXPORT 
btnExport.addEventListener('click', () => {
  if (!lastResult) return;

  const modeName = (MODE_META[lastResult.mode] || MODE_META.general).label;
  const { textA, textB, score, result } = lastResult;
  const { reframedA, reframedB, bridge, commonGround, tips } = result;

  const lines = [
    '══════════════════════════════════════════════════',
    '              ARGUMENT COOLER REPORT',
    '══════════════════════════════════════════════════',
    `Generated : ${new Date().toLocaleString()}`,
    `Mode      : ${modeName}`,
    `Intensity : ${score}° — ${heatLevel(score).label}`,
    '',
    '── SIDE A — Original ─────────────────────────────',
    textA,
    '',
    '── SIDE A — Reframed ─────────────────────────────',
    reframedA,
    '',
    '── SIDE B — Original ─────────────────────────────',
    textB,
    '',
    '── SIDE B — Reframed ─────────────────────────────',
    reframedB,
    '',
  ];

  if (bridge) {
    lines.push('── Communication Bridge ──────────────────────────');
    lines.push(bridge);
    lines.push('');
  }

  lines.push('── Common Ground ─────────────────────────────────');
  lines.push(commonGround);
  lines.push('');
  lines.push('── De-escalation Tips ────────────────────────────');
  (tips || []).forEach(t => lines.push(`  • ${t.title}: ${t.body}`));
  lines.push('');
  lines.push('══════════════════════════════════════════════════');
  lines.push('argumentcooler.app');

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = `argument-cooler-${Date.now()}.txt`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('Report downloaded', 'success', '📄');
});

// INIT 
updateHistoryCount();
updateModeCards();
handleShareLink();