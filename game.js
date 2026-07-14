/**
 * game.js
 * Main game controller for '공정유자' (Fair Yuja).
 * Manages game state, user interactions, physics setups, animations, and reporting.
 */

// --- Game State Variables ---
const state = {
  currentScreen: 'screen-start',
  recipeSteps: [
    {
      step: 1,
      question: "밀가루를 골라 주세요!",
      correctId: "strong_flour",
      message: "① 밀가루를 선택했습니다!\n👨‍🌾 밀 농부가 재배했습니다.",
      options: [
        { id: "frying_flour", name: "튀김가루", emoji: "🍤", color: "#F7F1E3" },
        { id: "soft_flour", name: "박력분", emoji: "🌾", color: "#F1E7C4" },
        { id: "rice_flour", name: "쌀가루", emoji: "🍚", color: "#ECEFF1" },
        { id: "strong_flour", name: "강력분", emoji: "🌾" , color: "#FFF9C4" }
      ]
    },
    {
      step: 2,
      question: "달걀을 골라 주세요!",
      correctId: "fertilized_egg",
      message: "③ 달걀을 선택했습니다!\n🥚 양계 농가가 생산했습니다.",
      options: [
        { id: "tazo_egg", name: "타조알", emoji: "🥚", color: "#FFF2CC" },
        { id: "mechuri_egg", name: "메추리알", emoji: "🥚", color: "#FFF9E6" },
        { id: "boiled_egg", name: "삶은계란", emoji: "🍳", color: "#FFE0B2" },
        { id: "fertilized_egg", name: "유정란", emoji: "🥚", color: "#FFD3B6" }
      ]
    },
    {
      step: 3,
      question: "빵을 부풀릴 재료를 골라 주세요!",
      correctId: "yeast",
      message: "이스트를 선택했습니다! 🍞",
      options: [
        { id: "mushroom", name: "버섯", emoji: "🍄" , color: "#E8F5E9" },
        { id: "baking_powder", name: "베이킹파우더", emoji: "🧪", color: "#E8F5E9" },
        { id: "yeast", name: "이스트", emoji: "🧫" , color: "#FFCDD2" },
        { id: "nuruk", name: "누룩", emoji: "🍶", color: "#FFF9C4" }
      ]
    },
    {
      step: 4,
      question: "유자 맛을 내는 재료를 골라 주세요!",
      correctId: "namhae_yuja",
      message: "② 유자를 선택했습니다!\n🍋 남해 유자 농가가 재배했습니다.",
      options: [
        { id: "namhae_yuja", name: "남해 유자청", emoji: "🍋", color: "#FFEAA7" },
        { id: "lemon_marmalade", name: "레몬청", emoji: "🍋", color: "#FFF59D" },
        { id: "orange_jam", name: "오렌지잼", emoji: "🍊", color: "#FFE0B2" },
        { id: "yuja_candy", name: "유자맛 사탕", emoji: "🍬", color: "#F3E5F5" }
      ]
    },
    {
      step: 5,
      question: "반죽을 부드럽게 만드는 재료를 골라 주세요!",
      correctId: "butter",
      message: "④ 버터를 선택했습니다!\n🐄 낙농가가 생산했습니다.",
      options: [
        { id: "butter", name: "버터", emoji: "🧈", color: "#FFEED9" },
        { id: "margarine", name: "마가린", emoji: "🧈", color: "#FFF59D" },
        { id: "sesame_oil", name: "참기름", emoji: "🍶", color: "#FFF9C4" },
        { id: "peanut_butter", name: "땅콩버터", emoji: "🥜", color: "#FFF4E6" }
      ]
    },
    {
      step: 6,
      question: "달콤한 맛을 내는 재료를 골라 주세요!",
      correctId: "sugar",
      message: "설탕을 선택했습니다! 🍬",
      options: [
        { id: "zeti", name: "제티", emoji: "🍫", color: "#E8D3FF" },
        { id: "sugar", name: "설탕", emoji: "🍬", color: "#E3F2FD" },
        { id: "salt", name: "소금", emoji: "🧂", color: "#ECEFF1" },
        { id: "pepper", name: "후추", emoji: "🧂", color: "#ECEFF1" }
      ]
    },
    {
      step: 7,
      question: "유자빵을 예쁘게 포장할 상자를 골라 주세요! 🎁",
      correctId: "eco_box",
      message: "🎁 포장 상자를 선택했습니다!\n📦 포장 직원이 친환경 포장 상자에 정성껏 포장했습니다.",
      options: [
        { id: "eco_box", name: "친환경 종이 상자", emoji: "📦", color: "#FAF0DD" },
        { id: "plastic_wrap", name: "편지봉투", emoji: "✉️", color: "#E0F7FA" },
        { id: "styrofoam", name: "이삿짐 박스", emoji: "🧊", color: "#ECEFF1" },
        { id: "foil", name: "파우치", emoji: "👝", color: "#CFD8DC" }
      ]
    }
  ],
  characters: [
    { id: 'farmer_yuja', name: '유자 농부', role: '원재료 재배', color: '#FFF3CD', amount: 0, fairShare: 25 },
    { id: 'farmer_wheat', name: '밀 농가', role: '원재료 재배', color: '#FFF9DB', amount: 0, fairShare: 10 },
    { id: 'farmer_poultry', name: '양계 농가', role: '원재료 생산', color: '#FFF4E6', amount: 0, fairShare: 10 },
    { id: 'driver', name: '운송 기사', role: '물류 수송', color: '#E3F2FD', amount: 0, fairShare: 10 },
    { id: 'baker', name: '제빵사', role: '가공 및 조리', color: '#E8F5E9', amount: 0, fairShare: 15 },
    { id: 'packer', name: '포장 직원', role: '포장 및 상품화', color: '#FCE4EC', amount: 0, fairShare: 10 },
    { id: 'designer', name: '디자이너', role: '브랜드 디자인', color: '#F3E5F5', amount: 0, fairShare: 10 },
    { id: 'sales', name: '판매 직원', role: '마케팅 & 판매', color: '#E8EAF6', amount: 0, fairShare: 10 }
  ],
  currentRecipeStepIndex: 0,
  selectedIngredients: [],
  kneadProgress: 0,
  isKneadingActive: false,
  lastSwipeTime: 0,
  lastSwipeX: 0,
  lastSwipeY: 0,
  bakingResult: null,
  totalMoney: 100000,
  billValue: 5000,
  billsRemaining: 20,
  billsDistributed: 0,
  physicsEngines: {}
};

// --- DOM Elements ---
const elStartGameBtn = document.getElementById('btn-start-game');
const elModalHowto = document.getElementById('modal-howto');
const elHowtoStartBtn = document.getElementById('btn-howto-start');
const elRestartGameBtn = document.getElementById('btn-restart-game');
const elIngredientsShelf = document.getElementById('ingredients-shelf');
const elMixingBowl = document.getElementById('mixing-bowl-obj');
const elKneadingProgress = document.getElementById('kneading-progress');
const elKneadBar = document.getElementById('knead-bar');
const elKneadPercent = document.getElementById('knead-percent');
const elKneadBtn = document.getElementById('btn-knead');
const elOven = document.getElementById('oven-obj');
const elOvenTimer = document.getElementById('oven-timer');
const elBakingResultPanel = document.getElementById('baking-result-panel');
const elResultBreadShape = document.getElementById('result-bread-shape');
const elResultTitle = document.getElementById('result-title');
const elResultDesc = document.getElementById('result-desc');
const elNextStageBtn = document.getElementById('btn-next-stage');
const elRetryBakingBtn = document.getElementById('btn-retry-baking');
const elMoneyVaultArea = document.getElementById('money-vault-area');
const elCharactersGridArea = document.getElementById('characters-grid-area');
const elSettleCompleteBtn = document.getElementById('btn-settle-complete');
const elRemainingBillsText = document.getElementById('remaining-bills-count');
const elReceiptItemsList = document.getElementById('receipt-items-list');
const elReceiptTotalSum = document.getElementById('receipt-total-sum');
const elFairTradeText = document.getElementById('fairtrade-analysis-text');

// --- Helper Functions ---

// Screen Switching
function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(scr => {
    scr.classList.remove('active');
  });
  const activeScreen = document.getElementById(screenId);
  activeScreen.classList.add('active');
  state.currentScreen = screenId;

  // Initialize/Clean physics for current screen
  if (state.physicsEngines[screenId]) {
    state.physicsEngines[screenId].resize();
    state.physicsEngines[screenId].start();
  }

  // Handle specific screen initializations
  if (screenId === 'screen-start') {
    initStartScreenPhysics();
  } else if (screenId === 'screen-baking') {
    initBakingScreen();
  } else if (screenId === 'screen-distribution') {
    initDistributionScreen();
  } else if (screenId === 'screen-result') {
    renderReceipt();
  }
}

// Generate Cute Vector Character SVG inline
function getCharacterSVG(charId) {
  const bgColors = {
    farmer_yuja: '#FFEAA7', farmer_wheat: '#FFE89E', farmer_poultry: '#FFD3B6',
    driver: '#B4DBFF', baker: '#FFFFFF', packer: '#FFD3E2',
    designer: '#E5C4FF', sales: '#C4D4FF'
  };
  const color = bgColors[charId] || '#E0E0E0';
  
  let features = '';
  if (charId === 'farmer_yuja') {
    // Straw hat and citron leaf
    features = `
      <polygon points="10,25 35,5 60,25" fill="#E6C280" stroke="#4A3F35" stroke-width="3" stroke-linejoin="round"/>
      <rect x="25" y="22" width="20" height="6" fill="#D4AF37" stroke="#4A3F35" stroke-width="2"/>
      <path d="M45,15 Q52,10 50,5 Q45,10 45,15 Z" fill="#72B195" stroke="#4A3F35" stroke-width="1.5"/>
    `;
  } else if (charId === 'farmer_wheat') {
    // Farmer cap and wheat stalk
    features = `
      <path d="M15,28 Q35,15 55,28 Z" fill="#D2B48C" stroke="#4A3F35" stroke-width="3"/>
      <circle cx="35" cy="18" r="4" fill="#C79E33" stroke="#4A3F35" stroke-width="2"/>
      <path d="M48,32 Q58,30 62,25" stroke="#F1C40F" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    `;
  } else if (charId === 'farmer_poultry') {
    // Chicken hood with red comb
    features = `
      <path d="M12,28 C12,10 58,10 58,28" fill="#FFFFFF" stroke="#4A3F35" stroke-width="3"/>
      <path d="M30,12 Q35,2 40,12" fill="#E74C3C" stroke="#4A3F35" stroke-width="2"/>
      <polygon points="32,32 35,37 38,32" fill="#F1C40F" stroke="#4A3F35" stroke-width="1"/>
    `;
  } else if (charId === 'driver') {
    // Driver cap and glasses
    features = `
      <path d="M15,26 L55,26 L48,15 L22,15 Z" fill="#3498DB" stroke="#4A3F35" stroke-width="3" stroke-linejoin="round"/>
      <rect x="18" y="24" width="34" height="4" fill="#2C3E50" rx="2"/>
      <circle cx="27" cy="36" r="6" fill="none" stroke="#4A3F35" stroke-width="2"/>
      <circle cx="43" cy="36" r="6" fill="none" stroke="#4A3F35" stroke-width="2"/>
      <line x1="33" y1="36" x2="37" y2="36" stroke="#4A3F35" stroke-width="2"/>
    `;
  } else if (charId === 'baker') {
    // Baker hat and necktie
    features = `
      <path d="M20,25 C15,10 55,10 50,25 Z" fill="#FFFFFF" stroke="#4A3F35" stroke-width="3"/>
      <rect x="23" y="22" width="24" height="6" fill="#FFFFFF" stroke="#4A3F35" stroke-width="2"/>
      <path d="M32,45 L35,52 L38,45 Z" fill="#E74C3C" stroke="#4A3F35" stroke-width="2"/>
    `;
  } else if (charId === 'packer') {
    // Pink ribbon
    features = `
      <circle cx="22" cy="18" r="8" fill="#FF8DA1" stroke="#4A3F35" stroke-width="2.5"/>
      <circle cx="48" cy="18" r="8" fill="#FF8DA1" stroke="#4A3F35" stroke-width="2.5"/>
      <polygon points="35,18 25,12 25,24" fill="#FF8DA1" stroke="#4A3F35" stroke-width="2"/>
      <polygon points="35,18 45,12 45,24" fill="#FF8DA1" stroke="#4A3F35" stroke-width="2"/>
      <circle cx="35" cy="18" r="4" fill="#FFD3E2" stroke="#4A3F35" stroke-width="2"/>
    `;
  } else if (charId === 'designer') {
    // Beret and square glasses
    features = `
      <ellipse cx="35" cy="20" rx="22" ry="8" fill="#9B59B6" stroke="#4A3F35" stroke-width="3"/>
      <rect x="33" y="10" width="4" height="6" fill="#8E44AD"/>
      <rect x="20" y="32" width="10" height="10" fill="none" stroke="#4A3F35" stroke-width="2" rx="2"/>
      <rect x="40" y="32" width="10" height="10" fill="none" stroke="#4A3F35" stroke-width="2" rx="2"/>
      <line x1="30" y1="37" x2="40" y2="37" stroke="#4A3F35" stroke-width="2"/>
    `;
  } else if (charId === 'sales') {
    // Apron collar and headmic
    features = `
      <path d="M20,45 L35,52 L50,45" fill="none" stroke="#2ECC71" stroke-width="4" stroke-linecap="round"/>
      <path d="M52,32 Q62,38 52,44" fill="none" stroke="#4A3F35" stroke-width="2" stroke-linecap="round"/>
      <circle cx="51" cy="44" r="3" fill="#4A3F35"/>
    `;
  }

  return `
    <svg viewBox="0 0 70 70" width="70" height="70" style="display: block;">
      <!-- Body & Face base -->
      <circle cx="35" cy="35" r="30" fill="${color}" stroke="#4A3F35" stroke-width="3"/>
      
      <!-- Cheeks -->
      <ellipse cx="20" cy="42" rx="5" ry="3" fill="#FF8888" opacity="0.5" />
      <ellipse cx="50" cy="42" rx="5" ry="3" fill="#FF8888" opacity="0.5" />

      <!-- Eyes -->
      <circle cx="26" cy="36" r="3.5" fill="#4A3F35"/>
      <circle cx="44" cy="36" r="3.5" fill="#4A3F35"/>

      <!-- Mouth (Smile) -->
      <path d="M31,43 Q35,47 39,43" fill="none" stroke="#4A3F35" stroke-width="3" stroke-linecap="round"/>

      <!-- Unique Character Features overlay -->
      ${features}
    </svg>
  `;
}

// Particle Splash Animation (Success / Capture)
function spawnSplashParticles(container, x, y, count = 12, color = '#FFD25A') {
  const colors = [color, '#FFB3B3', '#A8E6CF', '#DCECFB', '#FFFDF6', '#FFE3E3'];
  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    const randColor = colors[Math.floor(Math.random() * colors.length)];
    particle.style.backgroundColor = randColor;
    particle.style.border = '2px solid #4A3F35';
    
    // Random directions
    const angle = Math.random() * Math.PI * 2;
    const speed = 2 + Math.random() * 8;
    const tx = Math.cos(angle) * speed * 12;
    const ty = Math.sin(angle) * speed * 12;

    particle.style.setProperty('--tx', `${tx}px`);
    particle.style.setProperty('--ty', `${ty}px`);
    
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;

    container.appendChild(particle);
    
    // Clean up
    setTimeout(() => {
      particle.remove();
    }, 850);
  }
}

// --- Screen 0: Start Screen Logic ---
function initStartScreenPhysics() {
  const container = document.getElementById('start-physics-area');
  container.innerHTML = ''; // clear

  let engine = state.physicsEngines['screen-start'];
  if (!engine) {
    engine = new AntiGravity(container);
    state.physicsEngines['screen-start'] = engine;
  } else {
    engine.clear();
  }

  engine.globalGravity = 0.0; // zero-g floats

  // Add 12 cute drifting citrons/lemons
  for (let i = 0; i < 12; i++) {
    const citron = document.createElement('div');
    citron.className = 'floating-fruit';
    citron.innerHTML = '🍋';
    citron.style.left = `${Math.random() * (engine.width - 60)}px`;
    citron.style.top = `${Math.random() * (engine.height - 60)}px`;
    container.appendChild(citron);

    engine.addElement(citron, {
      vx: (Math.random() - 0.5) * 3,
      vy: (Math.random() - 0.5) * 3,
      bounce: 0.9,
      friction: 0.995,
      floating: false,
      gravityMultiplier: 0
    });
  }

  engine.start();
}

// --- Screen 1: Baking Stage Logic ---
// --- Screen 1: Baking Stage Logic ---
function initBakingScreen() {
  const container = document.getElementById('screen-baking');
  
  // Set up engine if not initialized
  let engine = state.physicsEngines['screen-baking'];
  if (!engine) {
    engine = new AntiGravity(container);
    state.physicsEngines['screen-baking'] = engine;
  } else {
    engine.clear();
  }

  engine.globalGravity = 0.35; // standard gravity

  // Reset recipe variables
  state.selectedIngredients = [];
  state.currentRecipeStepIndex = 0;
  state.kneadProgress = 0;
  state.isKneadingActive = false;
  
  // Reset UI
  elMixingBowl.style.display = 'flex';
  elMixingBowl.style.transform = 'scale(1)';
  elMixingBowl.className = 'mixing-bowl';
  elOven.style.display = 'none';
  elOven.className = 'oven-object';
  elBakingResultPanel.style.display = 'none';
  elKneadingProgress.style.display = 'none';
  elKneadBtn.style.display = 'inline-flex';
  elKneadBtn.disabled = true;
  elKneadBtn.innerText = '🥣 반죽하기 (모든 재료 선택 필요)';
  document.getElementById('baking-instruction').innerText = '각 질문에 맞는 알맞은 재료를 드래그하여 넣어주세요!';
  document.getElementById('baking-feedback-bubble').style.display = 'none';

  // Clean old dough and card objects if any
  container.querySelectorAll('.ingredient-card').forEach(card => card.remove());
  const oldDough = container.querySelector('.dough-object');
  if (oldDough) oldDough.remove();

  // Render the first recipe step questionnaire
  renderRecipeStep();
}

function renderRecipeStep() {
  const container = document.getElementById('screen-baking');
  const engine = state.physicsEngines['screen-baking'];
  
  // Clean old ingredient cards in screen-baking first and reset physics
  container.querySelectorAll('.ingredient-card').forEach(card => card.remove());
  engine.clear();

  // engine.clear() wipes targets too, so re-register the mixing bowl as the
  // drop target that captures whichever ingredient card is dragged into it
  engine.addTarget(elMixingBowl, {
    radius: 120,
    strength: 0.4,
    onCapture: (el) => {
      captureRecipeOption(el, el.dataset.id);
    }
  });

  const stepObj = state.recipeSteps[state.currentRecipeStepIndex];
  
  // Update shelf step headers
  document.getElementById('shelf-step-title').innerText = `STEP ${stepObj.step} / ${state.recipeSteps.length}`;
  document.getElementById('shelf-step-question').innerText = stepObj.question;
  
  // Update bowl fillings indicator count
  const indicator = document.getElementById('bowl-fillings-indicator');
  const countText = indicator.querySelector('.fill-count');
  indicator.classList.add('has-items');
  countText.innerText = `(${state.currentRecipeStepIndex}/${state.recipeSteps.length})`;
  
  // Clear and render new option cards
  elIngredientsShelf.innerHTML = '';
  stepObj.options.forEach(opt => {
    const card = document.createElement('div');
    card.className = 'ingredient-card';
    card.dataset.id = opt.id;
    card.style.backgroundColor = opt.color;

    const emoji = document.createElement('div');
    emoji.className = 'ingredient-emoji';
    emoji.innerText = opt.emoji;
    card.appendChild(emoji);

    const name = document.createElement('div');
    name.className = 'ingredient-name';
    name.innerText = opt.name;
    card.appendChild(name);

    elIngredientsShelf.appendChild(card);
  });
  
  // Read coordinates and load cards into physics engine after layout finishes
  setTimeout(() => {
    const cards = elIngredientsShelf.querySelectorAll('.ingredient-card');
    cards.forEach(card => {
      engine.addElement(card, {
        bounce: 0.3,
        friction: 0.92,
        gravityMultiplier: 0
      });
    });
    engine.start();
  }, 100);
}

function captureRecipeOption(el, id) {
  const container = document.getElementById('screen-baking');
  const engine = state.physicsEngines['screen-baking'];
  
  // Prevent double capture in same step
  if (state.selectedIngredients.length > state.currentRecipeStepIndex) return;

  state.selectedIngredients.push(id);
  
  // Show capture particle explosion
  const elRect = el.getBoundingClientRect();
  const pRect = container.getBoundingClientRect();
  const x = elRect.left - pRect.left + elRect.width / 2;
  const y = elRect.top - pRect.top + elRect.height / 2;
  
  const stepObj = state.recipeSteps[state.currentRecipeStepIndex];
  const optionData = stepObj.options.find(o => o.id === id);
  spawnSplashParticles(container, x, y, 15, optionData.color);

  // Mark card as captured
  el.classList.add('in-bowl');
  engine.removeElement(el);
  
  // Remove all other options from engine and fade them out
  const cards = elIngredientsShelf.querySelectorAll('.ingredient-card');
  cards.forEach(card => {
    if (card !== el) {
      engine.removeElement(card);
      card.style.opacity = '0';
      card.style.pointerEvents = 'none';
      setTimeout(() => card.remove(), 400);
    }
  });

  // Bowl feedback bounce animation
  elMixingBowl.classList.add('attracting');
  setTimeout(() => elMixingBowl.classList.remove('attracting'), 200);

  // Display feedback bubble toast
  const bubble = document.getElementById('baking-feedback-bubble');
  bubble.style.display = 'block';

  // Format and show message
  let feedbackMessage = `"${optionData.name}"을(를) 선택했습니다!`;
  // Check if correct option was selected and has special farmer speech
  if (id === stepObj.correctId && stepObj.message) {
    feedbackMessage = stepObj.message;
  }
  bubble.innerHTML = feedbackMessage.replace(/\n/g, '<br>');

  // Move to next step or activate kneading
  setTimeout(() => {
    // Hide bubble
    bubble.style.display = 'none';

    // Fully remove the captured card now that its animation has played out
    el.style.transition = 'opacity 0.3s ease';
    el.style.opacity = '0';
    setTimeout(() => el.remove(), 300);

    if (state.currentRecipeStepIndex < state.recipeSteps.length - 1) {
      state.currentRecipeStepIndex++;
      renderRecipeStep();
    } else {
      // Done with all steps
      finishIngredientSelection();
    }
  }, 1800);
}

function finishIngredientSelection() {
  const indicator = document.getElementById('bowl-fillings-indicator');
  const countText = indicator.querySelector('.fill-count');
  indicator.classList.add('has-items');
  countText.innerText = `(${state.recipeSteps.length}/${state.recipeSteps.length})`;

  elKneadBtn.disabled = false;
  elKneadBtn.innerText = '🥣 반죽하기!';
  document.getElementById('baking-instruction').innerText = '반죽하기 버튼을 누르거나 볼을 마우스로 비벼 반죽해 주세요!';
}

// Kneading trigger handler
function startKneading() {
  if (state.selectedIngredients.length < state.recipeSteps.length) return;
  
  // Lock ingredients shelf
  const cards = elIngredientsShelf.querySelectorAll('.ingredient-card');
  cards.forEach(card => {
    state.physicsEngines['screen-baking'].removeElement(card);
    card.style.opacity = '0.3';
    card.style.pointerEvents = 'none';
  });

  state.isKneadingActive = true;
  elKneadBtn.style.display = 'none';
  elKneadingProgress.style.display = 'block';
  elMixingBowl.classList.add('kneading');
  document.getElementById('baking-instruction').innerText = '볼을 막 마우스로 비비거나 반죽 버튼을 연타해 주세요!';

  // Allow clicking on the bowl to increase progress as well
  elMixingBowl.onclick = () => {
    if (!state.isKneadingActive) return;
    increaseKneadProgress(4);
  };

  // Drag/rub listener on bowl
  elMixingBowl.onpointermove = (e) => {
    if (!state.isKneadingActive) return;
    const now = Date.now();
    if (now - state.lastSwipeTime > 50) { // throttle
      const dx = Math.abs(e.clientX - state.lastSwipeX);
      const dy = Math.abs(e.clientY - state.lastSwipeY);
      if (dx + dy > 15) {
        increaseKneadProgress(1.5);
      }
      state.lastSwipeTime = now;
      state.lastSwipeX = e.clientX;
      state.lastSwipeY = e.clientY;
    }
  };
}

function increaseKneadProgress(amount) {
  state.kneadProgress = Math.min(100, state.kneadProgress + amount);
  elKneadBar.style.width = `${state.kneadProgress}%`;
  elKneadPercent.innerText = `${Math.floor(state.kneadProgress)}%`;

  // Scale mixing bowl slightly as it swells
  const scale = 1 + (state.kneadProgress / 100) * 0.15;
  elMixingBowl.style.transform = `scale(${scale})`;

  if (state.kneadProgress >= 100) {
    finishKneading();
  }
}

function finishKneading() {
  state.isKneadingActive = false;
  elMixingBowl.classList.remove('kneading');
  elMixingBowl.onclick = null;
  elMixingBowl.onpointermove = null;
  elKneadingProgress.style.display = 'none';

  // Make bowl shrink/disappear
  elMixingBowl.style.transform = 'scale(0)';
  setTimeout(() => {
    elMixingBowl.style.display = 'none';
    spawnDough();
  }, 350);
}

function spawnDough() {
  const container = document.getElementById('screen-baking');
  
  // Create dough DOM element
  const dough = document.createElement('div');
  dough.className = 'dough-object';
  dough.id = 'dough-obj';
  dough.innerHTML = `
    <div class="dough-face">
      <div class="dough-eye"></div>
      <div class="dough-eye"></div>
    </div>
  `;
  
  // Position it in workspace center
  const wRect = document.getElementById('kitchen-workspace').getBoundingClientRect();
  const cRect = container.getBoundingClientRect();
  const doughX = wRect.left - cRect.left + (wRect.width - 110) / 2;
  const doughY = wRect.top - cRect.top + (wRect.height - 80) / 2;
  
  dough.style.left = `${doughX}px`;
  dough.style.top = `${doughY}px`;
  container.appendChild(dough);

  // Transition instructions
  document.getElementById('baking-instruction').innerText = '반죽을 마우스로 잡고 오븐 안으로 드래그해 주세요!';

  // Show Oven
  elOven.style.display = 'flex';
  elOven.style.transform = 'scale(0)';
  setTimeout(() => {
    elOven.style.transform = 'scale(1)';
  }, 100);

  // Add Dough to Physics Engine
  const engine = state.physicsEngines['screen-baking'];
  engine.addElement(dough, {
    bounce: 0,
    friction: 0,
    onDragStart: (el) => {
      el.style.transform = 'scale(1.1)';
    }
  });

  // Target: Oven Snapping
  engine.addTarget(elOven, {
    radius: 130,
    strength: 0.5,
    onCapture: (el) => {
      // Capture dough and start baking!
      engine.removeElement(el);
      el.remove();
      startBaking();
    }
  });
}

function startBaking() {
  elOven.classList.add('baking');
  const timerBadge = document.getElementById('oven-timer');
  timerBadge.style.display = 'block';
  
  document.getElementById('baking-instruction').innerText = '유자빵이 맛있게 구워지는 중... 🍊';

  let countdown = 3;
  timerBadge.innerText = `${countdown}초`;

  const interval = setInterval(() => {
    countdown--;
    if (countdown > 0) {
      timerBadge.innerText = `${countdown}초`;
      // Smoke effects (steam emojis floating from oven)
      spawnBakingPuff();
    } else {
      clearInterval(interval);
      timerBadge.style.display = 'none';
      elOven.classList.remove('baking');
      showBakingResult();
    }
  }, 1000);
}

function spawnBakingPuff() {
  const container = document.getElementById('screen-baking');
  const oRect = elOven.getBoundingClientRect();
  const cRect = container.getBoundingClientRect();
  
  const puff = document.createElement('div');
  puff.innerText = '💨';
  puff.style.position = 'absolute';
  puff.style.fontSize = '24px';
  puff.style.pointerEvents = 'none';
  puff.style.left = `${oRect.left - cRect.left + oRect.width/2 - 12}px`;
  puff.style.top = `${oRect.top - cRect.top}px`;
  puff.style.transition = 'transform 1s ease-out, opacity 1s ease-out';
  
  container.appendChild(puff);
  
  setTimeout(() => {
    puff.style.transform = `translate(${(Math.random()-0.5)*80}px, -60px) scale(1.5)`;
    puff.style.opacity = '0';
  }, 50);

  setTimeout(() => puff.remove(), 1100);
}

function showBakingResult() {
  // Check Recipe correctness
  const correctIds = state.recipeSteps.map(step => step.correctId);
  const selectedIds = state.selectedIngredients;

  const isSuccess = correctIds.every(id => selectedIds.includes(id));
  
  elBakingResultPanel.style.display = 'flex';
  
  if (isSuccess) {
    state.bakingResult = 'success';
    elResultBreadShape.className = 'bread-shape success';
    elResultTitle.innerText = '⑤ 빵을 완성했습니다! 🍊';
    elResultDesc.innerHTML = '이 빵은 많은 사람들의 기여로 만들어졌습니다.<br><br>노릇노릇하고 귀여운 남해 유자빵이 완성되었어요! 수고한 동료들과 정산을 하러 가볼까요?';
    
    elNextStageBtn.style.display = 'inline-flex';
    elRetryBakingBtn.style.display = 'none';

    // Splash successful particles
    const container = document.getElementById('screen-baking');
    const rRect = elResultBreadShape.getBoundingClientRect();
    const cRect = container.getBoundingClientRect();
    spawnSplashParticles(container, rRect.left - cRect.left + rRect.width/2, rRect.top - cRect.top + rRect.height/2, 40, '#FFD25A');
  } else {
    state.bakingResult = 'fail';
    elResultBreadShape.className = 'bread-shape fail';
    
    elNextStageBtn.style.display = 'none';
    elRetryBakingBtn.style.display = 'inline-flex';

    // Figure out failure text
    let failReason = '유자빵이 아니에요ㅠㅠ';
    let failDetails = '조리법이 잘못되었어요. 엉뚱하고 이상한 모양의 빵이 나왔네요...';

    if (selectedIds.includes('salt')) {
      failReason = '짜디짠 소금 덩어리 빵! 🧂';
      failDetails = '설탕 대신 소금이 듬뿍 들어가서 도저히 먹을 수 없는 짠 소금 덩어리가 오븐에서 나왔어요!';
    } else if (selectedIds.includes('lemon_marmalade')) {
      failReason = '쭈글쭈글 레몬 시큼빵! 🍋';
      failDetails = '남해 유자 대신 레몬청을 넣는 바람에 너무 셔서 얼굴이 찌푸려지는 빵이 되었어요!';
    } else if (selectedIds.includes('margarine')) {
      failReason = '느끼느끼 마가린 덩어리 🧈';
      failDetails = '천연 버터 대신 저가 마가린을 듬뿍 넣어 느끼하고 빵 맛이 떨어져요!';
    } else {
      // Find out if they missed correct items
      const incorrectChoices = [];
      state.recipeSteps.forEach((step, idx) => {
        const selected = selectedIds[idx];
        if (selected !== step.correctId) {
          const opt = step.options.find(o => o.id === selected);
          incorrectChoices.push(opt ? opt.name : '잘못된 재료');
        }
      });
      failReason = '유자빵이 아니에요ㅠㅠ';
      failDetails = `[ ${incorrectChoices.join(', ')} ]과(와) 같이 알맞지 않은 재료가 섞여서 맛있는 남해 유자빵을 만들지 못했어요!`;
    }

    elResultTitle.innerText = failReason;
    elResultDesc.innerText = failDetails;
  }
}

// --- Screen 2: Value Distribution Stage Logic ---
function initDistributionScreen() {
  const container = document.getElementById('screen-distribution');
  
  // Clean old bill elements if any
  container.querySelectorAll('.money-bill').forEach(bill => bill.remove());

  // Set up engine
  let engine = state.physicsEngines['screen-distribution'];
  if (!engine) {
    engine = new AntiGravity(container);
    state.physicsEngines['screen-distribution'] = engine;
  } else {
    engine.clear();
  }

  engine.globalGravity = 0.28; // light gravity for paper money flutter
  
  // Reset values
  state.billsRemaining = 20;
  state.billsDistributed = 0;
  state.characters.forEach(c => c.amount = 0);
  elRemainingBillsText.innerText = state.billsRemaining;
  elSettleCompleteBtn.disabled = true;

  // Render Characters grid
  elCharactersGridArea.innerHTML = '';
  state.characters.forEach(char => {
    const card = document.createElement('div');
    card.className = 'character-card';
    card.dataset.id = char.id;
    card.style.backgroundColor = '#FFFFFF';

    const avatarWrapper = document.createElement('div');
    avatarWrapper.className = 'character-avatar-wrapper';
    avatarWrapper.innerHTML = getCharacterSVG(char.id);
    card.appendChild(avatarWrapper);

    const details = document.createElement('div');
    details.className = 'character-details';
    
    details.innerHTML = `
      <div class="character-meta">
        <span class="character-name">${char.name}</span>
        <span class="character-role-badge">${char.role}</span>
      </div>
      <div class="basket-area">
        <span class="basket-label">돈 바구니</span>
        <span class="basket-amount" id="amt-${char.id}">0원</span>
      </div>
    `;
    card.appendChild(details);

    // Click on basket area refunds money back to vault!
    card.onclick = () => {
      refundMoney(char.id);
    };

    elCharactersGridArea.appendChild(card);
  });

  // Spawn bills inside vault
  elMoneyVaultArea.innerHTML = '';
  
  // Layout offset to stack them nicely
  setTimeout(() => {
    for (let i = 0; i < 20; i++) {
      createBill(i);
    }

    // Register 8 Character Cards as Attraction Targets
    const charCards = elCharactersGridArea.querySelectorAll('.character-card');
    charCards.forEach(card => {
      engine.addTarget(card, {
        radius: 110,
        strength: 0.5,
        onCapture: (billEl) => {
          const charId = card.dataset.id;
          captureBill(billEl, charId);
        }
      });
    });

    engine.start();
  }, 100);
}

function createBill(index) {
  const vaultRect = elMoneyVaultArea.getBoundingClientRect();
  const cRect = document.getElementById('screen-distribution').getBoundingClientRect();
  
  const bill = document.createElement('div');
  bill.className = 'money-bill';
  bill.id = `bill-${index}`;
  bill.innerHTML = `
    <div class="bill-header">
      <span>5000</span>
      <span>유자은행</span>
    </div>
    <div class="bill-body">5,000원</div>
    <div class="bill-footer">FAIR CITRON</div>
  `;

  // Stack offset
  const x = vaultRect.left - cRect.left + (vaultRect.width - 140) / 2 + (Math.random() - 0.5) * 20;
  const y = vaultRect.top - cRect.top + (vaultRect.height - 120) + (index * -4); // stack upwards

  bill.style.left = `${x}px`;
  bill.style.top = `${y}px`;
  
  document.getElementById('screen-distribution').appendChild(bill);

  // Add bill to physics engine
  state.physicsEngines['screen-distribution'].addElement(bill, {
    bounce: 0,
    friction: 0,
    gravityMultiplier: 0, // static in vault stack until dragged
    onDragStart: (el) => {
      el.style.transform = 'scale(1.05) rotate(2deg)';
      const item = state.physicsEngines['screen-distribution'].elements.find(i => i.element === el);
      if (item) {
        item.gravityMultiplier = 0.85; // lighter paper feel
      }
    },
    onDragEnd: (el) => {
      el.style.transform = '';
    }
  });
}

function captureBill(billEl, charId) {
  const engine = state.physicsEngines['screen-distribution'];
  
  // Remove from physics and delete DOM
  engine.removeElement(billEl);
  billEl.remove();

  // Find character and allocate money
  const char = state.characters.find(c => c.id === charId);
  char.amount += state.billValue;
  
  state.billsDistributed++;
  state.billsRemaining--;
  elRemainingBillsText.innerText = state.billsRemaining;

  // Update UI amount
  document.getElementById(`amt-${charId}`).innerText = `${char.amount.toLocaleString()}원`;

  // Play reaction animation
  const card = elCharactersGridArea.querySelector(`[data-id="${charId}"]`);
  card.classList.add('dance');
  setTimeout(() => card.classList.remove('dance'), 500);

  // Spawn heart visuals
  spawnHeartFloating(card);

  // If all bills distributed, activate Complete button
  if (state.billsRemaining === 0) {
    elSettleCompleteBtn.disabled = false;
  }
}

function refundMoney(charId) {
  const char = state.characters.find(c => c.id === charId);
  if (char.amount <= 0) return; // nothing to refund

  char.amount -= state.billValue;
  state.billsDistributed--;
  state.billsRemaining++;
  elRemainingBillsText.innerText = state.billsRemaining;

  // Update UI amount
  document.getElementById(`amt-${charId}`).innerText = `${char.amount.toLocaleString()}원`;

  // Create new bill back in vault
  createBill(state.billsRemaining - 1);
  
  // Disable Complete button since a bill was refunded
  elSettleCompleteBtn.disabled = true;

  // Heart or sad bounce? Just a micro vibration to show action
  const card = elCharactersGridArea.querySelector(`[data-id="${charId}"]`);
  card.style.transform = 'scale(0.95)';
  setTimeout(() => card.style.transform = '', 100);
}

function spawnHeartFloating(cardElement) {
  const container = document.getElementById('screen-distribution');
  const cardRect = cardElement.getBoundingClientRect();
  const cRect = container.getBoundingClientRect();

  const heart = document.createElement('div');
  heart.className = 'heart-popup';
  heart.innerText = '❤️';
  
  // Random horizontal float offset
  const dx = (Math.random() - 0.5) * 80;
  heart.style.setProperty('--dx', `${dx}px`);
  
  // Center above card
  heart.style.left = `${cardRect.left - cRect.left + cardRect.width / 2 - 12}px`;
  heart.style.top = `${cardRect.top - cRect.top}px`;

  container.appendChild(heart);

  // Auto remove
  setTimeout(() => heart.remove(), 1000);
}

// --- Screen 3: Settle Report & Receipt Logic ---
function renderReceipt() {
  elReceiptItemsList.innerHTML = '';
  
  let playerShares = {};
  state.characters.forEach(char => {
    const percentage = (char.amount / state.totalMoney) * 100;
    playerShares[char.id] = percentage;

    const item = document.createElement('div');
    item.className = 'receipt-item';
    item.innerHTML = `
      <span class="item-name">${char.name} <span style="font-size: 11px; color: var(--color-text-light); font-weight:700;">(${char.role})</span></span>
      <span class="item-value">${char.amount.toLocaleString()}원 (${percentage}%)</span>
    `;
    elReceiptItemsList.appendChild(item);
  });

  // Calculate customized educational analysis
  const farmerSum = (state.characters.find(c => c.id === 'farmer_yuja').amount + 
                     state.characters.find(c => c.id === 'farmer_wheat').amount + 
                     state.characters.find(c => c.id === 'farmer_poultry').amount);
  
  const farmerPercent = (farmerSum / state.totalMoney) * 100;
  
  let reviewText = '';
  if (farmerPercent >= 45) {
    reviewText = `
      🌟 <strong>상생과 공정무역의 달인!</strong><br>
      농가 생산자분들께 전체 수익의 ${farmerPercent}%에 달하는 아주 따뜻하고 공정한 가치를 나누어 주셨습니다! 
      실제 유통 시장에서는 원재료 재배 농가 비율이 5~10% 내외로 가장 낮게 배분되는 아픔이 있습니다. 
      플레이어님이 배분한 따뜻한 가치가 널리 전파된다면 더욱 행복한 상생 사회가 될 수 있을 것입니다! 🍋
    `;
  } else if (farmerPercent >= 25) {
    reviewText = `
      👍 <strong>서로가 윈-윈(Win-Win)하는 훌륭한 나눔!</strong><br>
      생산 농가에 ${farmerPercent}%의 고른 기여도를 나누어 조화로운 수익 배분을 달성하셨습니다!
      노동에 정당한 대가를 지불하는 작은 실천들이 바로 공정무역의 핵심 가치입니다.
      모든 동료가 함께 웃으며 일할 수 있는 건강한 경제 생태계를 만들어 주셔서 감사합니다! 🌾
    `;
  } else {
    reviewText = `
      💡 <strong>조금 더 따뜻한 눈길이 필요해요!</strong><br>
      수고한 생산 농가들에게 돌아간 비중은 총 ${farmerPercent}%입니다. 
      실제 마트나 베이커리에서 파는 가공식품들도, 땀 흘려 농사지은 농민에게 돌아가는 몫은 10% 미만으로 매우 적은 편입니다.
      다음 도전에는 유자, 밀, 양계 농가분들에게 조금 더 따뜻한 가치 분배를 선물해보는 건 어떨까요? 다시 한번 도전해 보세요! 🥚
    `;
  }

  elFairTradeText.innerHTML = reviewText;

  // Trigger celebration particles for complete game
  const container = document.getElementById('screen-result');
  const scrollRect = elReceiptItemsList.getBoundingClientRect();
  const cRect = container.getBoundingClientRect();
  
  // Shoot dual stream of confetti
  spawnSplashParticles(container, scrollRect.left - cRect.left, scrollRect.top - cRect.top, 25, '#FFD25A');
  spawnSplashParticles(container, scrollRect.right - cRect.left, scrollRect.top - cRect.top, 25, '#FFB3B3');
}

// Reset entire game states
function resetGameToStart() {
  // Clear any existing active physics loops
  Object.values(state.physicsEngines).forEach(engine => {
    engine.stop();
    engine.clear();
  });

  // Clear ingredients
  state.selectedIngredients = [];
  state.currentRecipeStepIndex = 0;
  state.kneadProgress = 0;
  state.isKneadingActive = false;

  // Clear characters
  state.characters.forEach(c => c.amount = 0);
  state.billsRemaining = 20;
  state.billsDistributed = 0;

  // Transition to start
  showScreen('screen-start');
}

// --- Wire Button Event Handlers ---
elStartGameBtn.addEventListener('click', () => {
  elModalHowto.classList.add('active');
});

elHowtoStartBtn.addEventListener('click', () => {
  elModalHowto.classList.remove('active');
  showScreen('screen-baking');
});

elKneadBtn.addEventListener('click', () => {
  startKneading();
});

elNextStageBtn.addEventListener('click', () => {
  showScreen('screen-distribution');
});

elRetryBakingBtn.addEventListener('click', () => {
  initBakingScreen();
});

elSettleCompleteBtn.addEventListener('click', () => {
  showScreen('screen-result');
});

elRestartGameBtn.addEventListener('click', () => {
  resetGameToStart();
});

// --- Initialize application on load ---
window.addEventListener('DOMContentLoaded', () => {
  showScreen('screen-start');
});
