const spawnPoint = document.querySelector('.falling_part');
const player1 = document.getElementById('player');
const h1 = document.querySelector('h1');
let points = 0;

function EggSpawn() {
    const egg = document.createElement('div');
    egg.classList.add('egg');
    spawnPoint.appendChild(egg);

    egg.style.left = `${Math.floor(Math.random() * spawnPoint.getBoundingClientRect().width)}px`;
    egg.style.top = `0px`;

    let fallSpeed = 1000;

    function moveEgg() {
        let eggRect = egg.getBoundingClientRect();
        let playerRect = player1.getBoundingClientRect();

        // Move egg down
        egg.style.top = `${egg.offsetTop + fallSpeed}px`;

        // Collision detection
        if (
            eggRect.bottom >= playerRect.top &&
            eggRect.left < playerRect.right &&
            eggRect.right > playerRect.left
        ) {
            let collect = new Audio()
            collect.src = 'Catch.mp3'
            collect.play()
            points++;
            h1.textContent = `Points: ${points}`;
            egg.remove();
            return; // stop moving
        }

        // Remove egg if it goes off screen
        if (eggRect.top > window.innerHeight) {
            egg.remove();
            return;
        }
        if(points >= 10){
            fallSpeed = 2000
        }
        else if(points >= 20){
            fallSpeed = 3000
        }

        requestAnimationFrame(moveEgg);
    }

    requestAnimationFrame(moveEgg);
}

setInterval(EggSpawn, 3000);
