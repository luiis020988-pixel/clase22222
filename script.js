const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreDisplay = document.getElementById('score');
const livesDisplay = document.getElementById('lives');
const startButton = document.getElementById('startButton');

canvas.width = 800;
canvas.height = 600;

let ship;
let bullets = [];
let enemies = [];
let score = 0;
let lives = 3;
let level = 1;
let enemyFrequency = 1000; // Intervalo de aparición de enemigos
let gameInterval;

class Ship {
    constructor() {
        this.x = canvas.width / 2 - 25;
        this.y = canvas.height - 60;
        this.width = 50;
        this.height = 30;
        this.color = 'cyan';
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }

    move(dir) {
        if (dir === 'left' && this.x > 0) {
            this.x -= 10;
        } else if (dir === 'right' && this.x < canvas.width - this.width) {
            this.x += 10;
        }
    }

    shoot() {
        bullets.push(new Bullet(this.x + this.width / 2));
    }
}

class Bullet {
    constructor(x) {
        this.x = x;
        this.y = canvas.height - 70;
        this.width = 5;
        this.height = 20;
        this.color = 'red';
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }

    update() {
        this.y -= 5;
    }
}

class Enemy {
    constructor() {
        this.x = Math.random() * (canvas.width - 50);
        this.y = 0;
        this.width = 50;
        this.height = 50;
        this.color = 'orange';
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }

    update() {
        this.y += level; // Aumenta la velocidad con el nivel
    }
}

function startGame() {
    ship = new Ship();
    bullets = [];
    enemies = [];
    score = 0;
    lives = 3;
    level = 1;
    enemyFrequency = 1000;

    scoreDisplay.innerText = `Puntos: ${score}`;
    livesDisplay.innerText = `Vidas: ${lives}`;
    
    clearInterval(gameInterval);
    gameInterval = setInterval(gameLoop, 1000 / 60); // 60 FPS
    setInterval(spawnEnemy, enemyFrequency); // Generar enemigos
}

function spawnEnemy() {
    if (lives > 0) {
        enemies.push(new Enemy());
    }
}

function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    ship.draw();
    
    bullets.forEach((bullet, index) => {
        bullet.update();
        bullet.draw();
        
        // Verificar colisión con enemigos
        enemies.forEach((enemy, enemyIndex) => {
            if (
                bullet.x < enemy.x + enemy.width &&
                bullet.x + bullet.width > enemy.x &&
                bullet.y < enemy.y + enemy.height &&
                bullet.y + bullet.height > enemy.y
            ) {
                // Colisión
                score += 10;
                bullets.splice(index, 1);
                enemies.splice(enemyIndex, 1);
                scoreDisplay.innerText = `Puntos: ${score}`;
                
                if (score % 50 === 0) {
                    level++;
                    enemyFrequency *= 0.9; // Aumenta la dificultad
                    clearInterval(gameInterval);
                    gameInterval = setInterval(gameLoop, 1000 / 60);
                }
            }
        });
    });

    enemies.forEach((enemy, index) => {
        enemy.update();
        enemy.draw();
        
        // Verificar si un enemigo toca la nave
        if (enemy.y + enemy.height > ship.y && 
            enemy.x < ship.x + ship.width && 
            enemy.x + enemy.width > ship.x) {
            lives--;
            livesDisplay.innerText = `Vidas: ${lives}`;
            enemies.splice(index, 1);
            
            if (lives <= 0) {
                clearInterval(gameInterval);
                alert("¡Juego Terminado!");
                startButton.style.display = "block";
            }
        }
    });
}

window.addEventListener('keydown', (event) => {
    if (event.code === 'ArrowLeft') {
        ship.move('left');
    } else if (event.code === 'ArrowRight') {
        ship.move('right');
    } else if (event.code === 'Space') {
        ship.shoot();
    }
});

startButton.addEventListener('click', () => {
    startButton.style.display = "none";
    startGame();
});
