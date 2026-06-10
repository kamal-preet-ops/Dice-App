/* ==========================================================================
   AeroRoll - Application Logic (3D Physics, Synth Audio, Stats, History)
   ========================================================================== */

// --- Constants & Configurations ---
const FACE_TRANSFORMS = {
  1: { x: 0, y: 0 },       // Front
  6: { x: 0, y: 180 },     // Back
  3: { x: 0, y: -90 },     // Right
  4: { x: 0, y: 90 },      // Left
  2: { x: -90, y: 0 },     // Top
  5: { x: 90, y: 0 }       // Bottom
};

// --- Application State ---
let state = {
  theme: 'neon',
  diceCount: 1,
  isRolling: false,
  soundEnabled: true,
  history: [],
  stats: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 },
  totalDiceRolled: 0,
  sumOfAllRolls: 0
};

// --- DOM Elements ---
const bodyEl = document.body;
const rollBtn = document.getElementById('roll-btn');
const soundBtn = document.getElementById('sound-btn');
const statsResetBtn = document.getElementById('stats-reset-btn');
const clearHistoryBtn = document.getElementById('clear-history-btn');
const themeControl = document.getElementById('theme-control');
const diceCountControl = document.getElementById('dice-count-control');

const diceBox1 = document.getElementById('dice-box-1');
const diceBox2 = document.getElementById('dice-box-2');
const dice3d1 = document.getElementById('dice-1');
const dice3d2 = document.getElementById('dice-2');

const resultText = document.getElementById('result-text');
const resultSubtext = document.getElementById('result-subtext');
const historyList = document.getElementById('history-list');
const historyEmpty = document.getElementById('history-empty');

const totalRollsVal = document.getElementById('total-rolls-val');
const avgRollVal = document.getElementById('avg-roll-val');

// Audio variables
let audioCtx = null;

// --- Initialize App ---
document.addEventListener('DOMContentLoaded', () => {
  loadStateFromStorage();
  setupEventListeners();
  applyStateToUI();
});

// --- Local Storage Sync ---
function saveStateToStorage() {
  localStorage.setItem('aeroroll_state', JSON.stringify({
    theme: state.theme,
    diceCount: state.diceCount,
    soundEnabled: state.soundEnabled,
    history: state.history,
    stats: state.stats,
    totalDiceRolled: state.totalDiceRolled,
    sumOfAllRolls: state.sumOfAllRolls
  }));
}

function loadStateFromStorage() {
  const saved = localStorage.getItem('aeroroll_state');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      state = { ...state, ...parsed };
    } catch (e) {
      console.error("Failed to parse storage, using defaults", e);
    }
  }
}

function applyStateToUI() {
  // Apply theme
  bodyEl.className = '';
  bodyEl.classList.add(`theme-${state.theme}`);
  
  // Set theme active button
  Array.from(themeControl.children).forEach(btn => {
    btn.classList.toggle('active', btn.dataset.theme === state.theme);
  });

  // Set dice count active button & visibility
  Array.from(diceCountControl.children).forEach(btn => {
    btn.classList.toggle('active', parseInt(btn.dataset.count) === state.diceCount);
  });
  updateDiceVisibility();

  // Apply sound setting
  updateSoundButtonUI();

  // Update statistics dashboards
  updateStatsUI();

  // Render history entries
  renderHistoryUI();
}

// --- Event Listeners Setup ---
function setupEventListeners() {
  // Roll triggers
  rollBtn.addEventListener('click', rollDice);
  
  // Custom double-click or click on dice container itself to roll
  diceBox1.addEventListener('click', rollDice);
  diceBox2.addEventListener('click', rollDice);

  // Keyboard controls
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Space' || e.key.toLowerCase() === 'r') {
      // Prevent browser default scroll for Spacebar
      if (e.code === 'Space') {
        e.preventDefault();
      }
      rollDice();
    }
  });

  // Theme changes
  themeControl.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    state.theme = btn.dataset.theme;
    bodyEl.className = '';
    bodyEl.classList.add(`theme-${state.theme}`);
    
    Array.from(themeControl.children).forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    saveStateToStorage();
  });

  // Dice count changes
  diceCountControl.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    state.diceCount = parseInt(btn.dataset.count);
    
    Array.from(diceCountControl.children).forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    updateDiceVisibility();
    saveStateToStorage();
    
    // Reset reading
    resultText.textContent = '-';
    resultSubtext.textContent = 'Ready to roll';
  });

  // Sound toggle
  soundBtn.addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    updateSoundButtonUI();
    saveStateToStorage();
    
    // Play test click if unmuting
    if (state.soundEnabled) {
      playSynthClick(300, 0.1, 0.05);
    }
  });

  // Reset stats & history
  statsResetBtn.addEventListener('click', () => {
    if (confirm("Are you sure you want to reset all roll history and stats?")) {
      state.history = [];
      state.stats = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
      state.totalDiceRolled = 0;
      state.sumOfAllRolls = 0;
      
      saveStateToStorage();
      applyStateToUI();
      
      resultText.textContent = '-';
      resultSubtext.textContent = 'All data reset';
    }
  });

  // Clear history only
  clearHistoryBtn.addEventListener('click', () => {
    state.history = [];
    saveStateToStorage();
    renderHistoryUI();
  });
}

// --- UI Helpers ---
function updateDiceVisibility() {
  if (state.diceCount === 1) {
    diceBox2.classList.add('hidden');
  } else {
    diceBox2.classList.remove('hidden');
  }
}

function updateSoundButtonUI() {
  const iconUnmuted = soundBtn.querySelector('.icon-unmuted');
  const iconMuted = soundBtn.querySelector('.icon-muted');
  
  if (state.soundEnabled) {
    iconUnmuted.classList.remove('hidden');
    iconMuted.classList.add('hidden');
  } else {
    iconUnmuted.classList.add('hidden');
    iconMuted.classList.remove('hidden');
  }
}

// --- Audio Synthesizer (Web Audio API) ---
function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

function playSynthClick(freq, vol, duration) {
  try {
    initAudio();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(10, now + duration);
    
    gainNode.gain.setValueAtTime(vol, now);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + duration);
    
    osc.start(now);
    osc.stop(now + duration + 0.01);
  } catch (e) {
    console.warn("Audio play blocked", e);
  }
}

function playRollSynthSequence() {
  if (!state.soundEnabled) return;
  
  try {
    initAudio();
    const now = audioCtx.currentTime;
    
    // Simulate rolling sounds by synthesizing a sequence of 6 to 9 rapid click-taps
    const steps = 7 + Math.floor(Math.random() * 3);
    for (let i = 0; i < steps; i++) {
      const delay = (i / steps) * 0.7; // span across 700ms
      const decay = 0.04 + (i / steps) * 0.03; // slightly slower decays at the end
      const volume = 0.35 * (1 - (i / steps) * 0.7); // fade volume down slightly
      
      const pitch = 140 + Math.random() * 110 - (i * 8); // pitch deepens as dice slows
      
      setTimeout(() => {
        if (state.soundEnabled) {
          playSynthClick(pitch, volume, decay);
        }
      }, delay * 1000);
    }
  } catch (e) {
    console.error("Synthesizer failed: ", e);
  }
}

// --- Dice Roller Mechanism ---
function rollDice() {
  if (state.isRolling) return;
  state.isRolling = true;

  // Add disabled styling/flags to buttons
  rollBtn.disabled = true;
  rollBtn.querySelector('.btn-text').textContent = 'Rolling...';

  // Trigger synthesizer sequence
  playRollSynthSequence();

  // Apply physical shaking class to boxes
  diceBox1.classList.add('shaking');
  if (state.diceCount === 2) {
    diceBox2.classList.add('shaking');
  }

  // Generate random target faces
  const val1 = Math.floor(Math.random() * 6) + 1;
  const val2 = state.diceCount === 2 ? Math.floor(Math.random() * 6) + 1 : null;

  // Compute multi-spin 3D rotations
  // 4 to 6 full rotations (360 * N) to look dynamic, plus face angles, plus dynamic Z wobble
  const spinsX1 = (4 + Math.floor(Math.random() * 3)) * 360;
  const spinsY1 = (4 + Math.floor(Math.random() * 3)) * 360;
  const targetX1 = spinsX1 + FACE_TRANSFORMS[val1].x;
  const targetY1 = spinsY1 + FACE_TRANSFORMS[val1].y;
  const targetZ1 = (Math.random() * 24 - 12); // -12 to +12 deg tilt

  dice3d1.style.transform = `rotateX(${targetX1}deg) rotateY(${targetY1}deg) rotateZ(${targetZ1}deg)`;

  let targetX2, targetY2, targetZ2;
  if (state.diceCount === 2) {
    const spinsX2 = (4 + Math.floor(Math.random() * 3)) * 360;
    const spinsY2 = (4 + Math.floor(Math.random() * 3)) * 360;
    targetX2 = spinsX2 + FACE_TRANSFORMS[val2].x;
    targetY2 = spinsY2 + FACE_TRANSFORMS[val2].y;
    targetZ2 = (Math.random() * 24 - 12);
    
    // Add small delay to second die to make them look separate
    setTimeout(() => {
      dice3d2.style.transform = `rotateX(${targetX2}deg) rotateY(${targetY2}deg) rotateZ(${targetZ2}deg)`;
    }, 100);
  }

  // Animation lock timeline (matching transition time of CSS)
  setTimeout(() => {
    // Stop shake animation
    diceBox1.classList.remove('shaking');
    diceBox2.classList.remove('shaking');

    // Update state & history details
    const finalSum = val1 + (val2 || 0);
    
    // Register stats
    state.stats[val1]++;
    state.totalDiceRolled++;
    state.sumOfAllRolls += val1;
    
    if (state.diceCount === 2) {
      state.stats[val2]++;
      state.totalDiceRolled++;
      state.sumOfAllRolls += val2;
    }

    // Register history
    const timestamp = new Date().toTimeString().split(' ')[0];
    const newEntry = {
      id: Date.now(),
      values: state.diceCount === 2 ? [val1, val2] : [val1],
      sum: finalSum,
      timestamp: timestamp
    };
    state.history.unshift(newEntry);
    
    // Limit history list sizes to 50 items for efficiency
    if (state.history.length > 50) {
      state.history.pop();
    }

    // Play tactile ending impact click sound
    if (state.soundEnabled) {
      setTimeout(() => {
        playSynthClick(90, 0.45, 0.08); // Deep impact sound
      }, 50);
    }

    // Refresh UI dashboards
    updateStatsUI();
    renderHistoryUI();
    saveStateToStorage();

    // Result Text Readout
    resultText.textContent = finalSum;
    if (state.diceCount === 2) {
      resultSubtext.textContent = `Rolled ${val1} and ${val2}`;
    } else {
      resultSubtext.textContent = `Rolled a ${val1}`;
    }

    // Re-enable interactions
    state.isRolling = false;
    rollBtn.disabled = false;
    rollBtn.querySelector('.btn-text').textContent = 'Roll Dice';

  }, 1400); // 1.4 seconds matching styles.css transition
}

// --- Update Stats Panel ---
function updateStatsUI() {
  const counts = Object.values(state.stats);
  const total = counts.reduce((acc, curr) => acc + curr, 0);

  for (let i = 1; i <= 6; i++) {
    const val = state.stats[i];
    const pct = total > 0 ? Math.round((val / total) * 100) : 0;
    
    const barInner = document.querySelector(`.stats-row[data-val="${i}"] .stats-bar-inner`);
    const countText = document.getElementById(`count-${i}`);
    const percentText = document.getElementById(`percent-${i}`);

    if (barInner) barInner.style.width = `${pct}%`;
    if (countText) countText.textContent = val;
    if (percentText) percentText.textContent = `${pct}%`;
  }

  // Update summaries
  totalRollsVal.textContent = state.history.length;
  
  if (state.totalDiceRolled > 0) {
    const avg = (state.sumOfAllRolls / state.totalDiceRolled).toFixed(2);
    avgRollVal.textContent = avg;
  } else {
    avgRollVal.textContent = '0.00';
  }
}

// --- Render History Panel ---
function renderHistoryUI() {
  historyList.innerHTML = '';
  
  if (state.history.length === 0) {
    historyEmpty.classList.remove('hidden');
    historyList.appendChild(historyEmpty);
    return;
  }
  
  historyEmpty.classList.add('hidden');
  
  state.history.forEach((entry, idx) => {
    const item = document.createElement('div');
    item.className = 'history-item';
    
    // Left section: Roll index & timestamp & badges
    const leftSec = document.createElement('div');
    leftSec.className = 'history-item-left';
    
    const indexBadge = document.createElement('span');
    indexBadge.className = 'history-index';
    indexBadge.textContent = `#${state.history.length - idx}`;
    
    const diceVals = document.createElement('div');
    diceVals.className = 'history-dice-values';
    
    entry.values.forEach(v => {
      const db = document.createElement('span');
      db.className = 'history-die-badge';
      db.textContent = v;
      diceVals.appendChild(db);
    });
    
    leftSec.appendChild(indexBadge);
    leftSec.appendChild(diceVals);
    
    // Right section: Sum display
    const sumVal = document.createElement('span');
    sumVal.className = 'history-sum';
    sumVal.textContent = entry.sum;
    
    item.appendChild(leftSec);
    item.appendChild(sumVal);
    
    historyList.appendChild(item);
  });
}
