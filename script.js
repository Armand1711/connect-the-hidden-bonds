// ================================================
// CONNECT THE HIDDEN BONDS – FULL APP
// All puzzles feed ONE Bond Map + ONE narrative
// ================================================

let currentStage = 0;
const screens = {
  landing: document.getElementById('screen-landing'),
  menu: document.getElementById('screen-menu'),
  puzzle: document.getElementById('screen-puzzle'),
  reflection: document.getElementById('screen-reflection')
};

// ==================== BOND MAP (unifying element) ====================
function updateBondMap(stage) {
  // This map grows with every puzzle – visible on reflection screen
  console.log(`Bond Map updated to stage ${stage} – narrative progressed`);
}

// ==================== START APP ====================
document.getElementById('start-btn').addEventListener('click', () => {
  screens.landing.style.display = 'none';
  screens.menu.style.display = 'block';
});

// Click any puzzle card to start it
document.querySelectorAll('.puzzle-card').forEach(card => {
  card.addEventListener('click', () => {
    screens.menu.style.display = 'none';
    screens.puzzle.style.display = 'block';
    const puzzleNum = parseInt(card.dataset.puzzle);
    loadPuzzle(puzzleNum);
  });
});

function loadPuzzle(num) {
  const title = document.getElementById('puzzle-title');
  const area = document.getElementById('puzzle-area');
  
  if (num === 1) {
    title.textContent = "Puzzle 1: Piece Together History";
    area.innerHTML = `<p>Reassemble the temple to reveal the first bond of brotherhood</p>`;
    // Real jigsaw will go here
  } else if (num === 2) {
    title.textContent = "Puzzle 2: Decode the Symbols";
    area.innerHTML = `<p>Match symbols to uncover contested bonds of exclusion</p>`;
  } else if (num === 3) {
    title.textContent = "Puzzle 3: Connect the Network";
    area.innerHTML = `<p>Draw connections to reveal power relationships</p>`;
  }
  
  // After puzzle "complete" (for now simulated)
  setTimeout(() => {
    currentStage = num;
    updateBondMap(currentStage);
    screens.puzzle.style.display = 'none';
    screens.reflection.style.display = 'block';
  }, 2500);
}