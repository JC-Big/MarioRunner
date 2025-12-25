const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe')
const pipe2 = document.querySelector('.pipe2')

const jump = () => {
 mario.classList.add('jump');

setTimeout(() => {
  mario.classList.remove('jump');
}, 700);
}

const loop = setInterval(() => {

  const pipePosition = pipe.offsetLeft;
  const pipe2Position = pipe2.offsetLeft;
  const marioPosition = +window.getComputedStyle(mario).bottom.replace('px',''); 

  if (pipePosition <= 150 && pipePosition > 0 && marioPosition < 185){
    pipe.style.animation = 'none';
    pipe.style.left =`${pipePosition}px`;

    pipe2.style.animation = 'none';
    pipe2.style.left =`${pipe2Position}px`;

    mario.style.animation = 'none';
    mario.style.bottom =`${marioPosition}px`;

    mario.src = './img/game-over.png';
    mario.style.width = '75px';
    mario.style.marginLeft = '80px';
  
    clearInterval(loop);
  }

  if (pipe2Position <= 150 && pipe2Position > 0 && marioPosition < 185){
    pipe.style.animation = 'none';
    pipe.style.left =`${pipePosition}px`;
   
    pipe2.style.animation = 'none';
    pipe2.style.left =`${pipe2Position}px`;

    mario.style.animation = 'none';
    mario.style.bottom =`${marioPosition}px`;

    mario.src = './img/game-over.png';
    mario.style.width = '75px';
    mario.style.marginLeft = '80px';

    setInterval(pipe2, delay);
    clearInterval(loop);
  }

}, 10)

document.addEventListener('keydown', jump);