let score = 0;
let cookiesPerClick = 1;
let cookiesPerSecond = 0;

// Upgrade data
const upgrades = {
  click: { cost: 15, level: 0, power: 1 },
  auto: { cost: 50, level: 0, power: 1 },
  factory: { cost: 250, level: 0, power: 10 }
};

// DOM Elements
const scoreEl = document.getElementById('score');
const cpcEl = document.getElementById('cpc');
const cpsEl = document.getElementById('cps');
const clickBtn = document.getElementById('click-btn');

const buyClickBtn = document.getElementById('buy-click-btn');
const buyAutoBtn = document.getElementById('buy-auto-btn');
const buyFactoryBtn = document.getElementById('buy-factory-btn');

// Click event
clickBtn.addEventListener('click', () => {
  score += cookiesPerClick;
  updateDisplay();
});

// Purchase function
function buyUpgrade(type) {
  const item = upgrades[type];
  if (score >= item.cost) {
    score -= item.cost;
    item.level++;
    
    // Increase cost by 15% each purchase
    item.cost = Math.round(item.cost * 1.15);

    if (type === 'click') {
      cookiesPerClick += item.power;
    } else {
      cookiesPerSecond += item.power;
    }
    
    updateDisplay();
  }
}

// Button listeners
buyClickBtn.addEventListener('click', () => buyUpgrade('click'));
buyAutoBtn.addEventListener('click', () => buyUpgrade('auto'));
buyFactoryBtn.addEventListener('click', () => buyUpgrade('factory'));

// Passive income loop (runs every 1 second)
setInterval(() => {
  if (cookiesPerSecond > 0) {
    score += cookiesPerSecond;
    updateDisplay();
  }
}, 1000);

// Update UI and button states
function updateDisplay() {
  scoreEl.textContent = Math.floor(score);
  cpcEl.textContent = cookiesPerClick;
  cpsEl.textContent = cookiesPerSecond;

  document.getElementById('click-cost').textContent = upgrades.click.cost;
  document.getElementById('click-level').textContent = upgrades.click.level;
  buyClickBtn.disabled = score < upgrades.click.cost;

  document.getElementById('auto-cost').textContent = upgrades.auto.cost;
  document.getElementById('auto-level').textContent = upgrades.auto.level;
  buyAutoBtn.disabled = score < upgrades.auto.cost;

  document.getElementById('factory-cost').textContent = upgrades.factory.cost;
  document.getElementById('factory-level').textContent = upgrades.factory.level;
  buyFactoryBtn.disabled = score < upgrades.factory.cost;
}

// Initialize button states on load
updateDisplay();
