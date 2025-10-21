(function(){
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');
  const displayEl = document.getElementById('display');
  const startBtn = document.getElementById('start');
  const pauseBtn = document.getElementById('pause');
  const resetBtn = document.getElementById('reset');
  const alarm = document.getElementById('alarm');

  let remaining = 30; // seconds
  let timerId = null;

  function pad(n){ return String(n).padStart(2, '0'); }
  function fmt(sec){ const m = Math.floor(sec/60), s = sec%60; return `${pad(m)}:${pad(s)}`; }
  function updateDisplay(){ displayEl.textContent = fmt(remaining); document.title = `${fmt(remaining)} • Countdown`; }
  function setFromInputs(){
    const m = Math.max(0, parseInt(minutesEl.value || '0', 10));
    const s = Math.max(0, Math.min(59, parseInt(secondsEl.value || '0', 10)));
    remaining = m*60 + s;
    updateDisplay();
  }

  function tick(){
    if(remaining > 0){
      remaining -= 1;
      updateDisplay();
      if(remaining === 0){
        try { alarm && alarm.play && alarm.play(); } catch(_) {}
        if(!alarm || alarm.paused){
          try {
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            const o = ctx.createOscillator(); const g = ctx.createGain();
            o.connect(g); g.connect(ctx.destination); o.frequency.value = 880; g.gain.value = 0.05;
            o.start(); setTimeout(()=>{ o.stop(); ctx.close(); }, 800);
          } catch(_) {}
        }
      }
    } else {
      pause();
    }
  }

  function start(){ if(timerId==null && remaining>0){ timerId = setInterval(tick, 1000); } }
  function pause(){ if(timerId!=null){ clearInterval(timerId); timerId = null; } }
  function reset(){ pause(); setFromInputs(); }

  minutesEl.addEventListener('change', setFromInputs);
  secondsEl.addEventListener('change', setFromInputs);
  startBtn.addEventListener('click', start);
  pauseBtn.addEventListener('click', pause);
  resetBtn.addEventListener('click', reset);

  setFromInputs();
})();
