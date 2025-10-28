const body = document.body;
const fantasma = document.querySelector('.tracker-fantasma');

let isMouseDown = false;

body.addEventListener('mousedown', () => {
  isMouseDown = true; 
});

body.addEventListener('mouseup', () => {
  isMouseDown = false; 
});

body.addEventListener('mousemove', (event) => {
  if (!isMouseDown) {
    return; 
  }
  const clientX = event.clientX;
  const clientY = event.clientY;
  
  fantasma.style.top = clientY + 'px';
  fantasma.style.left = clientX + 'px';
});