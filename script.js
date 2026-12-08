window.ghOpenMail = (url) => { window.location.href = url; };

// Language: English text lives in the HTML; Indonesian comes from i18n.js.
let ghLang = 'en';
const ghT = (key, english) => (ghLang === 'id' && window.GH_ID_UI && window.GH_ID_UI[key]) || english;
function ghSetLang(lang) {
  ghLang = lang === 'id' && window.GH_ID ? 'id' : 'en';
  document.documentElement.lang = ghLang;
  for (const el of document.querySelectorAll('[data-i18n]')) {
    if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
    const translated = window.GH_ID && window.GH_ID[el.dataset.i18n];
    el.innerHTML = ghLang === 'id' && translated ? translated : el.dataset.en;
  }
  for (const el of document.querySelectorAll('[data-i18n-ph]')) {
    if (el.dataset.enPh === undefined) el.dataset.enPh = el.placeholder;
    const translated = window.GH_ID && window.GH_ID[el.dataset.i18nPh];
    el.placeholder = ghLang === 'id' && translated ? translated : el.dataset.enPh;
  }
  if (document.body.dataset.titleId) {
    if (!document.body.dataset.titleEn) document.body.dataset.titleEn = document.title;
    document.title = ghLang === 'id' ? document.body.dataset.titleId : document.body.dataset.titleEn;
  }
  for (const button of document.querySelectorAll('[data-lang]')) {
    button.setAttribute('aria-pressed', String(button.dataset.lang === ghLang));
  }
  const toggle = document.querySelector('.menu-toggle');
  if (toggle) toggle.setAttribute('aria-label', toggle.getAttribute('aria-expanded') === 'true' ? ghT('menuClose', 'Close navigation menu') : ghT('menuOpen', 'Open navigation menu'));
  try { localStorage.setItem('gh-lang', ghLang); } catch (e) { /* storage unavailable */ }
}
for (const button of document.querySelectorAll('[data-lang]')) {
  button.addEventListener('click', () => ghSetLang(button.dataset.lang));
}
{
  const fromUrl = new URLSearchParams(location.search).get('lang');
  let saved = null;
  try { saved = localStorage.getItem('gh-lang'); } catch (e) { /* storage unavailable */ }
  const initial = fromUrl || saved || ((navigator.language || '').toLowerCase().startsWith('id') ? 'id' : 'en');
  if (initial === 'id') ghSetLang('id');
}
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-nav');

if (menuButton && navigation) {
  const closeMenu = () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', ghT('menuOpen', 'Open navigation menu'));
    navigation.classList.remove('is-open');
  };

  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? ghT('menuOpen', 'Open navigation menu') : ghT('menuClose', 'Close navigation menu'));
    navigation.classList.toggle('is-open', !isOpen);
  });
  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.masthead-inner')) closeMenu();
  });
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const hireForm = document.querySelector('#hire-form');
if (hireForm) {
  const errorBox = document.querySelector('#hf-error');
  hireForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const get = (name) => hireForm.elements[name].value.trim();
    const missing = [];
    for (const name of ['name', 'type', 'msg']) {
      const field = hireForm.elements[name];
      const empty = get(name) === '';
      field.setAttribute('aria-invalid', String(empty));
      if (empty) missing.push(field);
    }
    if (missing.length) {
      errorBox.textContent = ghT('err', 'Please fill in your name, the type of project, and a short description.');
      errorBox.hidden = false;
      missing[0].focus();
      return;
    }
    errorBox.hidden = true;
    const org = get('org');
    const label = (name) => hireForm.elements[name].selectedOptions[0].textContent.trim();
    const subject = `${ghT('subj', 'Project inquiry')}: ${label('type')}${org ? ` ${ghT('for', 'for')} ${org}` : ''}`;
    const body = [
      ghT('hi', 'Hi Josua,'),
      '',
      get('msg'),
      '',
      `${ghT('type', 'Type of project')}: ${label('type')}`,
      `${ghT('time', 'Timeline')}: ${label('time')}`,
      org ? `${ghT('org', 'Organization')}: ${org}` : null,
      '',
      ghT('regards', 'Regards,'),
      get('name'),
    ].filter((line) => line !== null).join('\n');
    window.ghOpenMail(`mailto:josuatambanaung@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
  });
}
