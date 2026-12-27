(() => {
  const tg = window.Telegram?.WebApp;
  try { tg?.ready(); tg?.expand(); } catch (_) {}
  const scenes = [...document.querySelectorAll('.scene')];
  let closeTimer;
  function showScene(id) {
    scenes.forEach(scene => scene.classList.toggle('active', scene.id === id));
    window.scrollTo(0, 0);
  }
  function closeAppAfter(ms = 3500) {
    clearTimeout(closeTimer);
    closeTimer = setTimeout(() => { try { tg?.close(); } catch (_) {} }, ms);
  }
  document.addEventListener('click', event => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;
    event.preventDefault();
    switch (button.dataset.action) {
      case 'love-yes': showScene('scene-ring'); break;
      case 'love-no': showScene('scene-sad'); closeAppAfter(); break;
      case 'marry-yes': showScene('scene-final'); break;
      case 'marry-no':
        document.getElementById('snow')?.classList.add('paused');
        document.getElementById('roses')?.classList.add('paused');
        showScene('scene-sorry'); closeAppAfter(); break;
      case 'finish': try { tg?.close(); } catch (_) {} break;
    }
  });
  function particles(parent, count, cls, min, max, delay) {
    if (!parent) return;
    for (let i=0;i<count;i++) {
      const p=document.createElement('i'); p.className=cls;
      p.style.left=(Math.random()*100)+'%';
      p.style.animationDuration=(min+Math.random()*(max-min))+'s';
      p.style.animationDelay=(-Math.random()*delay)+'s';
      p.style.opacity=(.25+Math.random()*.65);
      parent.appendChild(p);
    }
  }
  particles(document.getElementById('snow'),52,'flake',8,17,17);
  particles(document.getElementById('roses'),9,'rose-petal',14,23,23);
})();