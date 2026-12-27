let data = null;
let currentLang = 'ru';

async function loadContent() {
  try {
    const res = await fetch('content.json?t=' + Date.now());
    data = await res.json();
    currentLang = localStorage.getItem('lang') || data.defaultLang || 'ru';
    render();
  } catch (err) {
    document.getElementById('content').innerHTML =
      '<p>Ошибка загрузки content.json</p>';
    console.error(err);
  }
}

function render() {
  const t = data[currentLang];
  document.documentElement.lang = currentLang;
  document.title = t.siteTitle;

  document.getElementById('site-title').textContent = t.siteTitle;
  document.getElementById('nav-home').textContent = t.nav.home;
  document.getElementById('nav-about').textContent = t.nav.about;
  document.getElementById('footer').textContent = t.footer || '';

  const main = document.getElementById('content');
  main.innerHTML = '';

  for (const block of t.blocks) {
    const el = document.createElement('section');
    el.className = 'block ' + block.type;

    if (block.type === 'hero') {
      el.innerHTML = `<h2>${block.heading}</h2><p>${block.text}</p>`;
    } else if (block.type === 'features') {
      const items = block.items.map(i =>
        `<div class="item"><h3>${i.title}</h3><p>${i.text}</p></div>`
      ).join('');
      el.innerHTML = `<h2>${block.heading}</h2><div class="items">${items}</div>`;
    } else if (block.type === 'text') {
      el.innerHTML = `<h2>${block.heading || ''}</h2><p>${block.text || ''}</p>`;
    } else {
      el.innerHTML = `<h2>${block.heading || ''}</h2><p>${block.text || ''}</p>`;
    }

    main.appendChild(el);
  }

  document.querySelectorAll('button.lang').forEach(b => {
    b.disabled = b.dataset.lang === currentLang;
  });
}

document.addEventListener('click', e => {
  if (e.target.matches('button.lang')) {
    currentLang = e.target.dataset.lang;
    localStorage.setItem('lang', currentLang);
    render();
  }
});

loadContent();
