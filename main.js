const card1 = document.getElementById("card1");
const card2 = document.getElementById("card2");
const card3 = document.getElementById("card3");

card1.addEventListener("click", function() {

     if (card1.textContent === "brownie") {
        card1.textContent = "75918896878278 (key: decimal code)";
    } else {
        card1.textContent = "brownie";
    }

});


card2.addEventListener("click", function() {

      if (card2.textContent === "you are") {
        card2.textContent = "62585E144A5B4E (key: hexademical code)";
    } else {
        card2.textContent = "you are";
    }

});


card3.addEventListener("click", function() {

      if (card3.textContent === "the best!") {
        card3.textContent = "164 150 145 40 142 145 163 164 41 (key: octal code)";
    } else {
        card3.textContent = "the best!";
    }

});

// PAGE NAVIGATION

const navButtons = document.querySelectorAll(".nav-button");

const pages = document.querySelectorAll(".page-section");


navButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const targetPage = button.dataset.page;


        // Hide all pages

        pages.forEach(function(page) {

            page.classList.remove("active");

        });


        // Remove active from all buttons

        navButtons.forEach(function(navButton) {

            navButton.classList.remove("active");

        });


        // Show selected page

        document.querySelector(
            `[data-page-section="${targetPage}"]`
        ).classList.add("active");


        // Highlight selected button

        button.classList.add("active");

    });

});

// THE MOSTS: FOLDER MESSAGES

const mostsFolderMessages = {

    "funniests": {
        title: "funniests",
        files: [
            {
                name: "message_001.txt",
                message: "i knowww i have many methods to keep the sex demon in check lmao"
            },
            {
                name: "message_002.txt",
                message: "oh and my favourite character in tbbt is the brown guy u can probably guess why lool"
            },
            {
                name: "message_003.txt",
                message: "BLYAAAAAAT"
            }
        ]
    },

    "most heartwarmings": {
        title: "most Heartwarmings",
        files: [
            {
                name: "message_001.txt",
                message: "i mean i'd never let you die i'd save u from anything"
            },
            {
                name: "message_002.txt",
                message: "idk what i did do to deserve u"
            }
        ]
    },

    "hottiests": {
        title: "hottiests",
        files: [
            {
                name: "message_001.txt",
                message: "idk if i can show those here... espesially considering im using github to make it public.. ;)"
            },
            {
                name: "message_002.txt",
                message: "sorry random guys who probably came in here to see smth interesting..."
            }
        ]
    },

    "cutests": {
        title: "cutests",
        files: [
            {
                name: "message_001.txt",
                message: "i dont want u to forget that i appreciate u and ur time"
            },
            {
                name: "message_002.txt",
                message: "i wish i could sleep with u X0 my dream"
            }
        ]
    }

};


// FIND ELEMENTS

const folderWindow = document.getElementById("folderWindow");
const folderTitle = document.getElementById("folderTitle");
const folderFiles = document.getElementById("folderFiles");
const closeFolder = document.getElementById("closeFolder");

const fileWindow = document.getElementById("fileWindow");
const fileTitle = document.getElementById("fileTitle");
const fileMessage = document.getElementById("fileMessage");
const closeFile = document.getElementById("closeFile");


// OPEN FOLDER

document.querySelectorAll(".desktop-folder").forEach(folder => {

    folder.addEventListener("click", () => {

        const folderName = folder.dataset.folder;
        const data = mostsFolderMessages[folderName];

        if (!data) return;

        folderTitle.textContent = data.title;

        folderFiles.innerHTML = "";

        data.files.forEach(file => {

            const fileButton = document.createElement("button");

            fileButton.className = "message-file";
            fileButton.textContent = "📄 " + file.name;

            // OPEN FILE

            fileButton.addEventListener("dblclick", () => {

                fileTitle.textContent = file.name;
                fileMessage.textContent = file.message;

                fileWindow.hidden = false;

            });

            folderFiles.appendChild(fileButton);

        });

        folderWindow.hidden = false;

    });

});


// CLOSE FOLDER

closeFolder.addEventListener("click", () => {

    folderWindow.hidden = true;

});


// CLOSE FILE

closeFile.addEventListener("click", () => {

    fileWindow.hidden = true;

});

// =====================================
// WHAT I LIKE MOST ABOUT YOU — GAME
// =====================================

// GAME SETTINGS

const totalRounds = 8;
const heartsPerRound = 15;

let currentRound = 1;
let heartsCaught = 0;
let gameActive = false;
let heartTimeout;
let nextHeartTimeout;


// ANSWERS — REPLACE WITH YOUR OWN MESSAGES

const likeMessages = [
    "that you're good in something i don't understand",
    "you somehow manage to be always nice and sweet",
    "you're extremly interesting to talk to you about anything",
    "your funny stories",
    "we both like the same things",
    "i feel very comfortable with you",
    "you're nerd. ultra nerd. yes, please, tell me about those obscure tech things i have no idea about",
    "you like to listen to me yapping. and i like yapping. and you ;)"
];


// GAME ELEMENTS

const gameMenu = document.getElementById("gameMenu");
const gameScreen = document.getElementById("gameScreen");
const gameResult = document.getElementById("gameResult");
const gameFinal = document.getElementById("gameFinal");

const gameField = document.getElementById("gameField");

const startGameButton = document.getElementById("startGame");
const nextRoundButton = document.getElementById("nextRound");
const retryRoundButton = document.getElementById("retryRound");

const roundNumber = document.getElementById("roundNumber");
const heartCounter = document.getElementById("heartCounter");

const resultTitle = document.getElementById("resultTitle");
const resultMessage = document.getElementById("resultMessage");


// HEART SPEED
// The higher the round, the faster the hearts.

function getHeartDuration() {
    const difficultyRound = Math.min(currentRound, 6);
    return Math.max(420, 1600 - ((difficultyRound - 1) * 170));
}

function getNextHeartDelay() {
    const difficultyRound = Math.min(currentRound, 6);
    return Math.max(80, 350 - ((difficultyRound - 1) * 35));
}


// SHOW ONLY ONE GAME SCREEN

function showGameScreen(screen) {

    gameMenu.style.display = "none";
    gameScreen.style.display = "none";
    gameResult.style.display = "none";
    gameFinal.style.display = "none";

    screen.style.display = "block";
}


// START A ROUND

function startRound() {

    clearTimeout(heartTimeout);
    clearTimeout(nextHeartTimeout);

    gameActive = true;
    heartsCaught = 0;

    gameField.innerHTML = "";

    roundNumber.textContent = "ROUND " + currentRound;
    heartCounter.textContent = "0 / " + heartsPerRound;

    showGameScreen(gameScreen);

    spawnHeart();
}


// CREATE A HEART

function spawnHeart() {

    if (!gameActive) return;

    if (heartsCaught >= heartsPerRound) {
        winRound();
        return;
    }

    const heart = document.createElement("button");

    heart.className = "game-heart";
    heart.textContent = "❤️";
    heart.type = "button";

    // RANDOM POSITION

    heart.style.position = "absolute";

    heart.style.left = (5 + Math.random() * 85) + "%";
    heart.style.top = (5 + Math.random() * 75) + "%";

    heart.style.transform = "translate(-50%, -50%)";

    gameField.appendChild(heart);


    // CLICK ON HEART

    heart.addEventListener("click", function() {

        if (!gameActive) return;

        clearTimeout(heartTimeout);

        heartsCaught++;

        heartCounter.textContent =
            heartsCaught + " / " + heartsPerRound;

        heart.remove();

        if (heartsCaught === heartsPerRound) {

            winRound();

        } else {

            nextHeartTimeout = setTimeout(
                spawnHeart,
                getNextHeartDelay()
            );

        }

    });


    // HEART DISAPPEARS IF NOT CAUGHT

    heartTimeout = setTimeout(function() {

        if (!gameActive) return;

        loseRound();

    }, getHeartDuration());

}


// WIN

function winRound() {

    gameActive = false;

    clearTimeout(heartTimeout);
    clearTimeout(nextHeartTimeout);

    gameField.innerHTML = "";

    showGameScreen(gameResult);

    resultTitle.textContent = "ROUND " + currentRound + " COMPLETE!";

    resultMessage.textContent = likeMessages[currentRound - 1];

    retryRoundButton.style.display = "none";

    nextRoundButton.style.display = "inline-block";

    if (currentRound === totalRounds) {

        nextRoundButton.textContent = "FINISH";

    } else {

        nextRoundButton.textContent = "NEXT ROUND";

    }

}


// LOSE

function loseRound() {

    gameActive = false;

    clearTimeout(heartTimeout);
    clearTimeout(nextHeartTimeout);

    gameField.innerHTML = "";

    showGameScreen(gameResult);

    resultTitle.textContent = "GAME OVER";

    resultMessage.textContent =
        "ooops! you missed it. try again, brownie";

    retryRoundButton.style.display = "inline-block";

    nextRoundButton.style.display = "none";

}


// NEXT ROUND

nextRoundButton.addEventListener("click", function() {

    if (currentRound === totalRounds) {

        showGameScreen(gameFinal);

    } else {

        currentRound++;

        startRound();

    }

});


// RETRY CURRENT ROUND

retryRoundButton.addEventListener("click", function() {

    startRound();

});


// START BUTTON

startGameButton.addEventListener("click", function() {

    currentRound = 1;

    startRound();

});


// INITIAL SCREEN

showGameScreen(gameMenu);

// FINAL LETTER

const introPage = document.querySelector(".intro-page");
const startButton = document.getElementById("start-final-button");
const mainPage = document.querySelector(".main-page-final");
const cityGuess = document.getElementById("city-guess");
const finalLetter = document.querySelector(".final-letter");

startButton.addEventListener("click", function() {
        introPage.style.display = "none";
        mainPage.style.display = "block";
});

cityGuess.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        console.log("ENTER PRESSED!");
        console.log("Your answer:", cityGuess.value);
        if (cityGuess.value.trim().toLowerCase() === "toronto") {
            console.log("CORRECT!");
            mainPage.style.display = "none";
            finalLetter.style.display = "block";
        } else {
            console.log("WRONG!");
            showSiteMessage("No. Try again.");
        }
    }
});

function showSiteMessage(message) {
    document.getElementById("modal-message").textContent = message;

    document.getElementById("site-modal").classList.add("active");
}

function closeSiteMessage() {
    document.getElementById("site-modal").classList.remove("active");
}

document.getElementById("modal-ok").addEventListener("click", closeSiteMessage);

document.getElementById("modal-close").addEventListener("click", closeSiteMessage);

const photos = [
    "birthday.exe/images/im1.png",
    "birthday.exe/images/im2.png",
    "birthday.exe/images/im3.png",
    "birthday.exe/images/im4.png",
    "birthday.exe/images/im5.png",
    "birthday.exe/images/im6.png",
    "birthday.exe/images/im7.png",
    "birthday.exe/images/im8.png",
    "birthday.exe/images/im9.png"
];

let currentPhoto = 0;

const galleryPhoto = document.getElementById("gallery-photo");
const photoCounter = document.getElementById("photo-counter");

function showPhoto() {
    galleryPhoto.src = photos[currentPhoto];
    photoCounter.textContent = `${currentPhoto + 1} / ${photos.length}`;
}

document.getElementById("next-photo").addEventListener("click", function() {
    currentPhoto++;

    if (currentPhoto >= photos.length) {
        currentPhoto = 0;
    }

    showPhoto();
});

document.getElementById("prev-photo").addEventListener("click", function() {
    currentPhoto--;

    if (currentPhoto < 0) {
        currentPhoto = photos.length - 1;
    }

    showPhoto();
});

const pixelGirl = document.getElementById("pixel-girl");
const pixelExpressions = [
    "im-cool.png",
    "im-happy.png",
    "im-heart.png",
    "im-kissy.png",
    "im-shy.png",
    "im-sleep.png",
    "im-wonder.png",
]

let currentExpression = -1;

pixelGirl.addEventListener("click", function() {
    currentExpression++;

    if (currentExpression >= pixelExpressions.length) {
        currentExpression = 0;
    }
    pixelGirl.src = "birthday.exe/images/" + pixelExpressions[currentExpression];
});
