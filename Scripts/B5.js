document.addEventListener('DOMContentLoaded', function () {
    
    function setStaticProgress(barId, percentage) {
        const bar = document.getElementById(barId);
        if (bar) {
            bar.style.width = percentage + '%';
            bar.textContent = percentage + '%';
        }
    }

    setStaticProgress('myBar1', 60);
    setStaticProgress('myBar2', 30);
    setStaticProgress('myBar3', 53);

   
    const startButton = document.getElementById('startAnimation');
    const animatedBar = document.getElementById('animatedBar');
    let width = 0;
    let intervalId = null;

    function frame() {
        if (width >= 100) {
            clearInterval(intervalId);
            intervalId = null;
        } else {
            width++;
            animatedBar.style.width = width + '%';
            animatedBar.textContent = width + '%';
        }
    }

    startButton.addEventListener('click', function () {
        if (intervalId !== null) {
            return;
        }
        width = 0; 
        intervalId = setInterval(frame, 20); 
    });
});