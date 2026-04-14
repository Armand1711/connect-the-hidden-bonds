const svg = document.getElementById('map-svg');
let currentStage = 0;

// ==================== BOND MAP – SINGLE UNIFYING NARRATIVE THREAD ====================
function updateBondMap() {
  let html = `<circle cx="400" cy="170" r="35" fill="#5e0b15" id="temple-node"/>`;
  
  if (currentStage >= 1) {
    html += `<line x1="400" y1="170" x2="520" y2="100" stroke="#d4af37" stroke-width="11"/>`;
  }
  if (currentStage >= 2) {
    html += `<line x1="400" y1="170" x2="520" y2="240" stroke="#8b5a2b" stroke-width="9" stroke-dasharray="6"/>`;
  }
  if (currentStage >= 3) {
    html += `<line x1="520" y1="100" x2="680" y2="170" stroke="#d4af37" stroke-width="13"/>`;
  }
  if (currentStage >= 4) {
    html += `<line x1="680" y1="170" x2="400" y2="170" stroke="#ff6f00" stroke-width="14"/>`;
  }

  svg.innerHTML = html;
}

// ==================== SCREEN NAVIGATION ====================
const screens = {
  landing: document.getElementById('screen-landing'),
  menu: document.getElementById('screen-menu'),
  puzzle: document.getElementById('screen-puzzle'),
  reflection: document.getElementById('screen-reflection')
};

// Start Button - moves from Landing to Puzzle Menu
document.getElementById('start-btn').addEventListener('click', () => {
  screens.landing.style.display = 'none';
  screens.menu.style.display = 'block';
});

// Puzzle cards in menu - start selected puzzle
document.querySelectorAll('.puzzle-card').forEach(card => {
  card.addEventListener('click', () => {
    screens.menu.style.display = 'none';
    screens.puzzle.style.display = 'block';
    
    const puzzleNum = parseInt(card.dataset.puzzle);
    loadPuzzle(puzzleNum);
  });
});

// ==================== PUZZLE 1: JIGSAW (Linked to theme) ====================
function loadPuzzle(num) {
  const title = document.getElementById('puzzle-title');
  const area = document.getElementById('puzzle-area');

  if (num === 1) {
    title.innerHTML = `Puzzle 1: Rebuild the Temple<br>
      <small>Reassemble the temple to reveal the first hidden bond of brotherhood</small>`;
    
    area.innerHTML = `
      <div id="jigsaw-grid" style="display:grid; grid-template-columns:repeat(2,1fr); gap:14px; max-width:420px; margin:20px auto;">
        <div class="piece" draggable="true" data-id="1" style="background:#e8e0d4; height:160px; border:4px solid #5e0b15; border-radius:6px;">1</div>
        <div class="piece" draggable="true" data-id="2" style="background:#e8e0d4; height:160px; border:4px solid #5e0b15; border-radius:6px;">2</div>
        <div class="piece" draggable="true" data-id="3" style="background:#e8e0d4; height:160px; border:4px solid #5e0b15; border-radius:6px;">3</div>
        <div class="piece" draggable="true" data-id="4" style="background:#e8e0d4; height:160px; border:4px solid #5e0b15; border-radius:6px;">4</div>
      </div>
      <p id="puzzle-feedback" style="margin-top:25px; font-weight:500; min-height:28px;"></p>
    `;

    // Simple drag logic with narrative feedback
    let placed = 0;
    document.querySelectorAll('.piece').forEach(piece => {
      piece.addEventListener('dragend', () => {
        placed++;
        if (placed === 4) {
          document.getElementById('puzzle-feedback').innerHTML = `
            <strong>Brotherhood provided mutual aid and stability in the diamond rush chaos.</strong><br>
            <span style="font-size:0.9rem;">The first hidden bond is revealed.</span>
          `;
          currentStage = 1;
          updateBondMap();
          document.getElementById('next-btn').style.display = 'block';
        }
      });
    });
  }
}

// Next button (progresses the story through the Bond Map)
document.getElementById('next-btn').addEventListener('click', () => {
  currentStage++;
  updateBondMap();
  alert("Puzzle 1 complete. Bond Map updated.\n\nReady for Puzzle 2 – Symbol Matching (next commit)");
});

// ==================== START THE APP ====================
updateBondMap(0);