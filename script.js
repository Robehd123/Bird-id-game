// ANNIE'S BIRD ID - V5 (Polished & Bug Free)

// --- BIRD DATA (Top 50 Local) ---
const masterBirdList = [
    { name: "Robin", latin: "Erithacus rubecula", img: "images/robin.jpg" },
    { name: "Blue Tit", latin: "Cyanistes caeruleus", img: "images/bluetit.jpg" },
    { name: "Great Tit", latin: "Parus major", img: "images/greattit.jpg" },
    { name: "Blackbird", latin: "Turdus merula", img: "images/blackbird.jpg" },
    { name: "Magpie", latin: "Pica pica", img: "images/magpie.jpg" },
    { name: "Goldfinch", latin: "Carduelis carduelis", img: "images/goldfinch.jpg" },
    { name: "Chaffinch", latin: "Fringilla coelebs", img: "images/chaffinch.jpg" },
    { name: "Wood Pigeon", latin: "Columba palumbus", img: "images/woodpigeon.jpg" },
    { name: "Collared Dove", latin: "Streptopelia decaocto", img: "images/collareddove.jpg" },
    { name: "Dunnock", latin: "Prunella modularis", img: "images/dunnock.jpg" },
    { name: "Starling", latin: "Sturnus vulgaris", img: "images/starling.jpg" },
    { name: "House Sparrow", latin: "Passer domesticus", img: "images/housesparrow.jpg" },
    { name: "Long-tailed Tit", latin: "Aegithalos caudatus", img: "images/longtailedtit.jpg" },
    { name: "Greenfinch", latin: "Chloris chloris", img: "images/greenfinch.jpg" },
    { name: "Coal Tit", latin: "Periparus ater", img: "images/coaltit.jpg" },
    { name: "Wren", latin: "Troglodytes troglodytes", img: "images/wren.jpg" },
    { name: "Song Thrush", latin: "Turdus philomelos", img: "images/songthrush.jpg" },
    { name: "Nuthatch", latin: "Sitta europaea", img: "images/nuthatch.jpg" },
    { name: "Great Spotted Woodpecker", latin: "Dendrocopos major", img: "images/greatspottedwoodpecker.jpg" },
    { name: "Jay", latin: "Garrulus glandarius", img: "images/jay.jpg" },
    { name: "Grey Heron", latin: "Ardea cinerea", img: "images/greyheron.jpg" },
    { name: "Mute Swan", latin: "Cygnus olor", img: "images/muteswan.jpg" },
    { name: "Mallard", latin: "Anas platyrhynchos", img: "images/mallard.jpg" },
    { name: "Coot", latin: "Fulica atra", img: "images/coot.jpg" },
    { name: "Moorhen", latin: "Gallinula chloropus", img: "images/moorhen.jpg" },
    { name: "Canada Goose", latin: "Branta canadensis", img: "images/canadagoose.jpg" },
    { name: "Kestrel", latin: "Falco tinnunculus", img: "images/kestrel.jpg" },
    { name: "Buzzard", latin: "Buteo buteo", img: "images/buzzard.jpg" },
    { name: "Red Kite", latin: "Milvus milvus", img: "images/redkite.jpg" },
    { name: "Barn Owl", latin: "Tyto alba", img: "images/barnowl.jpg" },
    { name: "Tawny Owl", latin: "Strix aluco", img: "images/tawnyowl.jpg" },
    { name: "Pheasant", latin: "Phasianus colchicus", img: "images/pheasant.jpg" },
    { name: "Swift", latin: "Apus apus", img: "images/swift.jpg" },
    { name: "Swallow", latin: "Hirundo rustica", img: "images/swallow.jpg" },
    { name: "House Martin", latin: "Delichon urbicum", img: "images/housemartin.jpg" },
    { name: "Kingfisher", latin: "Alcedo atthis", img: "images/kingfisher.jpg" },
    { name: "Bullfinch", latin: "Pyrrhula pyrrhula", img: "images/bullfinch.jpg" },
    { name: "Siskin", latin: "Spinus spinus", img: "images/siskin.jpg" },
    { name: "Yellowhammer", latin: "Emberiza citrinella", img: "images/yellowhammer.jpg" },
    { name: "Pied Wagtail", latin: "Motacilla alba", img: "images/piedwagtail.jpg" },
    { name: "Grey Wagtail", latin: "Motacilla cinerea", img: "images/greywagtail.jpg" },
    { name: "Cormorant", latin: "Phalacrocorax carbo", img: "images/cormorant.jpg" },
    { name: "Oystercatcher", latin: "Haematopus ostralegus", img: "images/oystercatcher.jpg" },
    { name: "Curlew", latin: "Numenius arquata", img: "images/curlew.jpg" },
    { name: "Lapwing", latin: "Vanellus vanellus", img: "images/lapwing.jpg" },
    { name: "Puffin", latin: "Fratercula arctica", img: "images/puffin.jpg" },
    { name: "Herring Gull", latin: "Larus argentatus", img: "images/herringgull.jpg" },
    { name: "Black-headed Gull", latin: "Chroicocephalus ridibundus", img: "images/blackheadedgull.jpg" },
    { name: "Gannet", latin: "Morus bassanus", img: "images/gannet.jpg" },
    { name: "Great Crested Grebe", latin: "Podiceps cristatus", img: "images/greatcrestedgrebe.jpg" }
];

const ROUND_LIMIT = 20;

let gameDeck = [];
let currentBird = null;
let score = 0;
let roundCount = 0;
let passedBirds = [];

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// --- NEW HELPER: Stops button spamming ---
function setControlsState(enabled) {
    document.getElementById("submit-btn").disabled = !enabled;
    document.getElementById("hint-btn").disabled = !enabled;
    document.getElementById("pass-btn").disabled = !enabled;
    document.getElementById("guess-input").disabled = !enabled;
}

function restartGame() {
    // Reset Views
    document.getElementById("game-view").style.display = "block";
    document.getElementById("summary-view").style.display = "none";
    document.getElementById("passed-section").style.display = "none";

    let fullDeck = [...masterBirdList];
    shuffle(fullDeck);
    gameDeck = fullDeck.slice(0, Math.min(ROUND_LIMIT, fullDeck.length));
    
    score = 0;
    roundCount = 0;
    passedBirds = [];
    
    document.getElementById("score-display").textContent = "Score: 0";
    document.getElementById("result-message").textContent = "";
    document.getElementById("passed-list").innerHTML = "";
    
    loadNextBird();
}

function loadNextBird() {
    if (gameDeck.length === 0) {
        endGame();
        return;
    }

    currentBird = gameDeck.pop();
    roundCount++;

    // Re-enable controls for the new turn
    setControlsState(true);

    const imgElement = document.getElementById("bird-image");
    imgElement.src = currentBird.img;
    imgElement.onerror = function() {
        console.log("Failed to load: " + currentBird.img);
        this.src = ""; 
        this.alt = "Image not found for " + currentBird.name;
    };

    document.getElementById("count-display").textContent = `Bird: ${roundCount}/${ROUND_LIMIT}`;
    document.getElementById("latin-hint").style.display = "none";
    document.getElementById("result-message").textContent = "";
    document.getElementById("guess-input").value = "";
    document.getElementById("guess-input").focus();
}

function checkGuess() {
    // Disable controls immediately to prevent spam
    setControlsState(false);

    const userGuess = document.getElementById("guess-input").value.trim().toLowerCase();
    const correctAnswer = currentBird.name.toLowerCase();
    const messageElement = document.getElementById("result-message");

    // Intelligent Matching Logic
    let isCorrect = false;
    if (userGuess === correctAnswer) {
        isCorrect = true;
    } else if (correctAnswer.includes(userGuess) && userGuess.length > (correctAnswer.length * 0.6)) {
        isCorrect = true;
    } else {
        const tolerance = correctAnswer.length > 6 ? 2 : 1;
        if (getEditDistance(userGuess, correctAnswer) <= tolerance) {
            isCorrect = true;
        }
    }

    if (isCorrect) {
        messageElement.textContent = "CORRECT! IT'S A " + currentBird.name.toUpperCase();
        messageElement.style.color = "#27ae60"; 
        score++;
        document.getElementById("score-display").textContent = "Score: " + score;
        setTimeout(loadNextBird, 1500); 
    } else {
        messageElement.textContent = "INCORRECT. TRY AGAIN!";
        messageElement.style.color = "#c0392b"; 
        // Re-enable controls immediately so they can try again
        setControlsState(true);
        document.getElementById("guess-input").focus();
    }
}

function passBird() {
    // Disable controls immediately to prevent spam
    setControlsState(false);

    passedBirds.push(currentBird.name);
    
    const messageElement = document.getElementById("result-message");
    messageElement.textContent = "PASSED. The answer was: " + currentBird.name;
    messageElement.style.color = "#e74c3c";
    
    setTimeout(loadNextBird, 2000);
}

function showHint() {
    const hintElement = document.getElementById("latin-hint");
    hintElement.textContent = "Latin Name: " + currentBird.latin;
    hintElement.style.display = "block";
    document.getElementById("guess-input").focus();
}

// ... (Your showHint function is above here)

function endGame() {
    // HIDE GAME VIEW, SHOW SUMMARY VIEW
    document.getElementById("game-view").style.display = "none";
    document.getElementById("summary-view").style.display = "block";

    document.getElementById("result-message").textContent = "";
    
    // CHECK FOR PERFECT SCORE
    const titleElement = document.getElementById("final-score-title");
    
    // Check if score equals the round limit (20)
    if (score === ROUND_LIMIT) {
        titleElement.textContent = `PERFECT SCORE! YOU ARE A BIRD GENIUS!`;
        titleElement.style.color = "#d4af37"; // Gold color
        titleElement.style.fontSize = "1.8rem";
        startConfetti(); // Trigger the celebration
    } else {
        titleElement.textContent = `GAME OVER! FINAL SCORE: ${score}/${ROUND_LIMIT}`;
        titleElement.style.color = "#1a1a1a"; // Reset to black just in case
    }

    // Show passed birds if there are any
    if (passedBirds.length > 0) {
        document.getElementById("passed-section").style.display = "block";
        const listElement = document.getElementById("passed-list");
        passedBirds.forEach(birdName => {
            const li = document.createElement("li");
            li.textContent = birdName;
            listElement.appendChild(li);
        });
    } else if (score === ROUND_LIMIT) {
        // Hide the "Passed" section if she got them all right
        document.getElementById("passed-section").style.display = "none";
    }
}

// --- CONFETTI MAKER (Paste this right after endGame) ---
function startConfetti() {
    const colors = ['#e74c3c', '#f2d705', '#27ae60', '#3498db', '#9b59b6'];
    
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        
        // Random properties
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animation = `fall ${Math.random() * 3 + 2}s linear forwards`;
        
        document.body.appendChild(confetti);
        
        // Remove after animation to keep browser clean
        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}

// ... (Your getEditDistance function is below here)

// --- CONFETTI MAKER ---
function startConfetti() {
    const colors = ['#e74c3c', '#f2d705', '#27ae60', '#3498db', '#9b59b6'];
    
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        
        // Random properties
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animation = `fall ${Math.random() * 3 + 2}s linear forwards`;
        
        document.body.appendChild(confetti);
        
        // Remove after animation to keep browser clean
        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}

// Levenshtein Distance for typos
function getEditDistance(a, b) {
    if (a.length === 0) return b.length; 
    if (b.length === 0) return a.length; 
    var matrix = [];
    var i;
    for (i = 0; i <= b.length; i++) { matrix[i] = [i]; }
    var j;
    for (j = 0; j <= a.length; j++) { matrix[0][j] = j; }
    for (i = 1; i <= b.length; i++) {
        for (j = 1; j <= a.length; j++) {
            if (b.charAt(i - 1) == a.charAt(j - 1)) {
                matrix[i][j] = matrix[i - 1][j - 1];
            } else {
                matrix[i][j] = Math.min(matrix[i - 1][j - 1] + 1, Math.min(matrix[i][j - 1] + 1, matrix[i - 1][j] + 1));
            }
        }
    }
    return matrix[b.length][a.length];
}

document.getElementById("guess-input").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        checkGuess();
    }
});

restartGame();