const svg = document.getElementById('map-svg');
let currentStage = 0;

// ==================== BOND MAP (the single unifying element) ====================
function updateBondMap(stage) {
  let html = `<circle cx="400" cy="170" r="35" fill="#5e0b15" id="temple-node"/>`;
  
  // Stage 1: Brotherhood (warm gold)
  if (stage >= 1) html += `<line x1="400" y1="170" x2="520" y2="100" stroke="#d4af37" stroke-width="10"/>`;
  
  // Stage 2: Exclusion (cracked brown)
  if (stage >= 2) html += `<line x1="400" y1="170" x2="520" y2="240" stroke="#8b5a2b" stroke-width="8" stroke-dasharray="5"/>`;
  
  // Stage 3: Power (thick gold)
  if (stage >= 3) html += `<line x1="520" y1="100" x2="680" y2="170" stroke="#d4af37" stroke-width="12"/>`;
  
  // Stage 4: Modern Reflection (orange)
  if (stage >= 4) html += `<line x1="680" y1="170" x2="400" y2="170" stroke="#ff6f00" stroke-width="14"/>`;

  svg.innerHTML = html;
}

// ==================== PUZZLE 1: JIGSAW (Rebuild the Temple) ====================
function loadPuzzle1() {
  document.getElementById('puzzle-title').textContent = "Puzzle 1: Rebuild the Temple";
  document.getElementById('puzzle-area').innerHTML = `
    <p style="margin-bottom:15px;">Reassemble the temple to reveal the first bond</p>
    <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;" id="jigsaw">
      <div class="piece" draggable="true" data-id="1">1</div>
      <div class="piece" draggable="true" data-id="2">2</div>
      <div class="piece" draggable="true" data-id="3">3</div>
      <div class="piece" draggable="true" data-id="4">4</div>
    </div>
  `;
  
  setTimeout(() => {
    currentStage = 1;
    updateBondMap(1);
    document.getElementById('next-btn').style.display = 'block';
  }, 1200);
}

// ==================== NEXT BUTTON (advances the entire narrative) ====================
document.getElementById('next-btn').addEventListener('click', () => {
  currentStage++;
  updateBondMap(currentStage);

  const title = document.getElementById('puzzle-title');
  const area = document.getElementById('puzzle-area');

  if (currentStage === 2) {
    title.textContent = "Puzzle 2: Symbol Matching";
    area.innerHTML = `<p>Match the symbols to reveal contested bonds</p>`;
  } else if (currentStage === 3) {
    title.textContent = "Puzzle 3: Network Connecting";
    area.innerHTML = `<p>Connect the power lines</p>`;
  } else if (currentStage === 4) {
    title.textContent = "Puzzle 4: Layer-Peel";
    area.innerHTML = `<p>Peel the Rhodes window to see the full story</p>`;
  } else if (currentStage === 5) {
    title.textContent = "Your Bond Map Complete";
    area.innerHTML = `<p>Heritage matters because invisible bonds still decide who belongs.</p>`;
  }
});

// ==================== START THE APP ====================
loadPuzzle1();
updateBondMap(0);