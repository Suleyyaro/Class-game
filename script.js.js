* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Arial, sans-serif;
}

body {
    min-height: 100vh;

    display: flex;
    justify-content: center;
    align-items: center;

    background:
        radial-gradient(circle at top left, #24134f, transparent 40%),
        radial-gradient(circle at bottom right, #082b45, transparent 40%),
        #080a12;

    color: white;
}

.game-container {
    width: 400px;
    max-width: 90%;

    padding: 35px 25px;

    text-align: center;

    background: rgba(255, 255, 255, 0.06);

    border: 1px solid rgba(255, 255, 255, 0.12);

    border-radius: 25px;

    backdrop-filter: blur(15px);

    box-shadow:
        0 20px 60px rgba(0, 0, 0, 0.5);
}


/* GAME TITLE */

h1 {
    font-size: 30px;

    margin-bottom: 12px;

    text-transform: capitalize;

    color: #ffffff;

    text-shadow:
        0 0 10px rgba(255, 255, 255, 0.25);
}


/* PLAYER TURN */

#status {
    margin-bottom: 25px;

    font-size: 18px;

    font-weight: bold;

    color: #b8b8ff;
}


/* GAME BOARD */

.game-board {
    width: 330px;
    height: 330px;

    max-width: 100%;

    margin: auto;

    display: grid;

    grid-template-columns: repeat(3, 1fr);

    gap: 12px;
}


/* TILES */

.tile {
    width: 100%;
    height: 100%;

    border: none;

    border-radius: 18px;

    background: #f8f8fb;

    color: #111111;

    font-size: 52px;

    font-weight: 900;

    cursor: pointer;

    box-shadow:
        0 8px 15px rgba(0, 0, 0, 0.25);

    transition:
        transform 0.15s ease,
        box-shadow 0.2s ease,
        background 0.2s ease;
}


/* HOVER */

.tile:hover {
    transform: translateY(-3px);

    box-shadow:
        0 10px 25px rgba(255, 255, 255, 0.15);
}


/* CLICK EFFECT */

.tile:active {
    transform: scale(0.92);

    box-shadow:
        0 0 8px #8b5cf6,
        0 0 20px #8b5cf6,
        0 0 40px rgba(139, 92, 246, 0.6);
}


/* X STYLE */

.tile.x {
    color: #8b5cf6;

    text-shadow:
        0 0 8px rgba(139, 92, 246, 0.5),
        0 0 20px rgba(139, 92, 246, 0.3);
}


/* O STYLE */

.tile.o {
    color: #00bfff;

    text-shadow:
        0 0 8px rgba(0, 191, 255, 0.5),
        0 0 20px rgba(0, 191, 255, 0.3);
}


/* CLICKED TILE GLOW */

.tile.selected {
    animation: tileGlow 0.45s ease;
}


@keyframes tileGlow {

    0% {
        transform: scale(0.9);

        box-shadow:
            0 0 5px #8b5cf6;
    }

    50% {
        transform: scale(1.04);

        box-shadow:
            0 0 12px #8b5cf6,
            0 0 30px #8b5cf6,
            0 0 50px rgba(139, 92, 246, 0.5);
    }

    100% {
        transform: scale(1);

        box-shadow:
            0 8px 15px rgba(0, 0, 0, 0.25);
    }
}


/* WINNING TILES */

.tile.winner {
    background: #d9ffe8;

    color: #0b7a3b;

    animation: winnerGlow 1s infinite alternate;
}


@keyframes winnerGlow {

    from {
        box-shadow:
            0 0 8px #00ff88;
    }

    to {
        box-shadow:
            0 0 15px #00ff88,
            0 0 35px #00ff88,
            0 0 55px rgba(0, 255, 136, 0.5);
    }
}


/* RESTART BUTTON */

#restart {
    margin-top: 28px;

    padding: 13px 30px;

    border: none;

    border-radius: 30px;

    background: linear-gradient(
        135deg,
        #8b5cf6,
        #00bfff
    );

    color: white;

    font-size: 16px;

    font-weight: bold;

    cursor: pointer;

    box-shadow:
        0 5px 20px rgba(139, 92, 246, 0.35);

    transition:
        transform 0.2s ease,
        box-shadow 0.2s ease;
}


#restart:hover {
    transform: translateY(-3px);

    box-shadow:
        0 0 15px #8b5cf6,
        0 0 30px rgba(0, 191, 255, 0.4);
}


#restart:active {
    transform: scale(0.94);
}


/* MOBILE */

@media (max-width: 430px) {

    .game-container {
        padding: 28px 18px;
    }

    h1 {
        font-size: 25px;
    }

    .game-board {
        width: 290px;
        height: 290px;

        gap: 9px;
    }

    .tile {
        font-size: 43px;

        border-radius: 14px;
    }

}