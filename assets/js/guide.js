(() => {
  const progress = {};
  for (const key of Array.from({length:8}, (_, i) => `mmxguide-x${i+1}-collected-v1`)) {
    try {
      const record = JSON.parse(localStorage.getItem(key));
      progress[key] = record && typeof record === 'object' && !Array.isArray(record) ? record : {};
    } catch (_) { progress[key] = {}; }
  }
  function migrateGroups(game, groups) {
    const key = 'mmxguide-' + game + '-collected-v1';
    const saved = progress[key];
    // Split old group checks once, preserving individual choices.
    for (const [legacy, members] of Object.entries(groups)) {
      if (!saved[legacy]) continue;
      for (const id of members) saved[id] ??= true;
      delete saved[legacy];
      try { localStorage.setItem(key, JSON.stringify(saved)); } catch (_) { document.getElementById('save-note').hidden = false; }
    }
  }
  const x8Ids = kind => Array.from(document.querySelectorAll('[data-item^="x8-' + kind + '-"]'), button => button.dataset.item);
  const capsules = x8Ids('armor');
  const rareMetals = x8Ids('rare');
  migrateGroups('x3', {
      'x3-collect-5': ['x3-sub-1','x3-sub-3','x3-sub-4','x3-sub-6'],
      'x3-collect-6': ['x3-kangaroo','x3-hawk','x3-frog','x3-chimera']
  });
  migrateGroups('x4', {
      'x4-heart-tanks': Array.from({length: 8}, (_, i) => 'x4-heart-' + (i + 1)),
      'x4-collect-1': ['x4-armor-legs','x4-armor-head','x4-armor-arms','x4-armor-body'],
      'x4-collect-2': ['x4-sub-peacock','x4-sub-stingray']
  });
  migrateGroups('x5', {
      'x5-collect-2': ['x5-falcon-legs','x5-falcon-body','x5-falcon-head','x5-falcon-arms'],
      'x5-collect-3': ['x5-gaea-head','x5-gaea-body','x5-gaea-arms','x5-gaea-legs'],
      'x5-collect-4': ['x5-sub-1','x5-sub-5']
  });
  migrateGroups('x6', {
      'x6-collect-1': ['x6-blade-legs','x6-blade-head','x6-blade-body','x6-blade-arms'],
      'x6-collect-2': ['x6-shadow-arms','x6-shadow-legs','x6-shadow-body','x6-shadow-head'],
      'x6-collect-3': ['x6-sub-1','x6-sub-3']
  });
  migrateGroups('x7', {
      'x7-collect-1': ['x7-glide-legs','x7-glide-arms','x7-glide-head','x7-glide-body'],
      'x7-collect-2': ['x7-sub-3','x7-sub-8']
  });
  migrateGroups('x8', {
      'x8-collect-1': capsules,
      'x8-collect-2': rareMetals
    });
  document.querySelectorAll('.collect-toggle').forEach(button => {
    const id = button.dataset.item;
    const game = id.match(/^x[1-8]-/)?.[0].slice(0,-1) || 'x1';
    const key = `mmxguide-${game}-collected-v1`;
    const collected = progress[key];
    const label = button.closest('.loot')?.querySelector('b')?.textContent?.trim() || 'collectible';
    const stage = button.closest('.stage')?.querySelector('.stage-name strong')?.textContent?.trim() || '';
    function render() {
      const checked = !!collected[id];
      button.setAttribute('aria-pressed', String(checked));
      button.setAttribute('aria-label', (checked ? 'Unmark ' : 'Mark ') + label + (stage ? ' in ' + stage : '') + ' as collected');
      button.title = checked ? 'Collected — tap to undo' : 'Mark as collected';
    }
    render();
    button.addEventListener('click', () => {
      collected[id] = !collected[id];

      try { localStorage.setItem(key, JSON.stringify(collected)); } catch (_) { document.getElementById('save-note').hidden = false; }
      render();
    });
  });

  // Boss progress is independent of item progress and stored per game.
  const bossProgress = new Map();
  document.querySelectorAll('.game-panel .stage').forEach(stage => {
    const top=stage.querySelector('.stage-top');
    const portrait=top?.querySelector('.boss-art');
    const bossName=top?.querySelector('.stage-name strong')?.textContent?.trim();
    const panel=stage.closest('.game-panel');
    if(!portrait||!bossName||!panel)return;
    const game=panel.dataset.game;
    const key='mmxguide-'+game+'-bosses-v1';
    const id=bossName.toLowerCase().replace(/[^a-z0-9]+/g,'-');
    if (!bossProgress.has(key)) {
      let state;
      try { state = JSON.parse(localStorage.getItem(key)); } catch (_) {}
      bossProgress.set(key, state && typeof state === 'object' && !Array.isArray(state) ? state : {});
    }
    const saved = bossProgress.get(key);
    const button=document.createElement('button');button.type='button';button.className='boss-clear';button.setAttribute('data-boss',id);
    button.title='Mark boss defeated';
    portrait.replaceWith(button);button.append(portrait);
    function draw(){const done=!!saved[id];button.setAttribute('aria-pressed',String(done));button.setAttribute('aria-label',(done?'Unmark ':'Mark ')+bossName+(done?' as defeated':' as defeated'));button.title=done?'Defeated — tap to undo':'Mark boss defeated'}
    draw();button.addEventListener('click',()=>{saved[id]=!saved[id];try{localStorage.setItem(key,JSON.stringify(saved))}catch(_){document.getElementById('save-note').hidden=false;}draw()});
  });
  // Keep the native disclosures as the fallback when scripting is unavailable.
  document.querySelectorAll('.stage-top + details.fight-tip').forEach((details, index) => {
    const info = details.previousElementSibling.querySelector('.stage-info');
    const tip = details.querySelector('p');
    const name = info.querySelector('strong').textContent.trim();
    const key = document.createElement('button');
    key.type = 'button';
    key.className = 'tip-key';
    key.title = 'Battle tip for ' + name;
    key.setAttribute('aria-label', key.title);
    key.setAttribute('aria-expanded', 'false');
    tip.id = 'strategy-' + index;
    tip.className = 'strategy';
    tip.hidden = true;
    key.setAttribute('aria-controls', tip.id);
    function toggle(open) {
      tip.hidden = !open;
      key.setAttribute('aria-expanded', String(open));
    }
    key.addEventListener('click', () => toggle(tip.hidden));
    key.addEventListener('keydown', event => {
      if (event.key === 'Escape') toggle(false);
    });
    info.classList.add('has-tip');
    info.append(key);
    details.replaceWith(tip);
  });
  const gameButtons = document.querySelectorAll('[data-select-game]');
  const panels = new Map(Array.from(document.querySelectorAll('.game-panel'), el => [el.dataset.game,el]));
  const banners = new Map(Array.from(document.querySelectorAll('[data-banner]'), el => [el.dataset.banner,el]));
  // Keep hidden artwork out of the initial request queue, even on direct links.
  const requested = new Set();
  function loadArt(game, priority = 'high') {
    if (requested.has(game)) return;
    requested.add(game);
    const banner = banners.get(game);
    banner.fetchPriority = priority;
    banner.loading = 'eager';
    panels.get(game).querySelectorAll('img').forEach(img => { img.loading = 'eager'; });
  }
  function selectGame(game) {
    loadArt(game);
    panels.forEach((panel,id) => { panel.hidden = id !== game; });
    gameButtons.forEach(button => { if (button.dataset.selectGame === game) button.setAttribute('aria-current','page'); else button.removeAttribute('aria-current'); });
    banners.forEach((image,id) => { image.hidden = id !== game; });
    document.querySelector('.tag').textContent = game.toUpperCase();
    if (location.hash !== '#' + game) history.replaceState(null, '', '#' + game);
  }
  gameButtons.forEach(button => {
    button.addEventListener('pointerenter', () => loadArt(button.dataset.selectGame));
    button.addEventListener('focus', () => loadArt(button.dataset.selectGame));
    button.addEventListener('pointerdown', () => loadArt(button.dataset.selectGame));
    button.addEventListener('click', () => selectGame(button.dataset.selectGame));
  });
  const fromHash = () => selectGame(/^#x[1-8]$/.test(location.hash) ? location.hash.slice(1) : 'x1');
  fromHash();
  window.addEventListener('hashchange', fromHash);
  if ('serviceWorker' in navigator && window.isSecureContext) {
    // Let the selected guide finish before downloading the offline library.
    window.addEventListener('load', async () => {
      const current = document.querySelectorAll('.game-panel:not([hidden]) img, .scene img:not([hidden])');
      await Promise.allSettled(Array.from(current, img => img.decode()));
      try {
        await navigator.serviceWorker.register('./sw.js');
        await navigator.serviceWorker.ready;
      } catch {
        return; // The online guide remains usable without a service worker.
      }
      // Once offline files are available, warm one tab at a time between frames.
      if (!navigator.serviceWorker.controller || navigator.connection?.saveData) return;
      const games = Array.from(panels.keys());
      function warmNext() {
        if (document.hidden) return;
        const next = games.find(game => !requested.has(game));
        if (!next) return;
        loadArt(next, 'low');
        setTimeout(warmNext, 80);
      }
      setTimeout(warmNext, 150);
    }, {once:true});
  }
})();
