const settings = window.WEBORA || {};
const email = document.querySelector('#email-link');
const whatsapp = document.querySelector('#whatsapp-link');
if (settings.email) {
  email.href = 'mailto:' + settings.email + '?subject=' + encodeURIComponent('Projektanfrage an Webora');
  email.hidden = false;
}
if (settings.whatsapp) {
  whatsapp.href = 'https://wa.me/' + settings.whatsapp.replace(/\D/g, '');
  whatsapp.hidden = false;
  whatsapp.target = '_blank';
  whatsapp.rel = 'noopener noreferrer';
}
if (settings.email || settings.whatsapp) document.querySelector('#contact-note').hidden = true;
document.querySelector('#year').textContent = new Date().getFullYear();
const menu = document.querySelector('.menu');
const nav = document.querySelector('#navigation');
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}));

const previews = document.querySelectorAll('.site-preview');
function sizePreviews() {
  previews.forEach(box => {
    const frame = box.querySelector('iframe');
    frame.style.transform = 'scale(' + box.clientWidth / 1000 + ')';
  });
}
sizePreviews();
if ('ResizeObserver' in window) {
  const observer = new ResizeObserver(sizePreviews);
  previews.forEach(box => observer.observe(box));
} else {
  window.addEventListener('resize', sizePreviews);
}

const inquiry = document.querySelector('#inquiry');
if (inquiry) inquiry.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(inquiry);
  const subject = 'Projektanfrage: ' + data.get('type');
  const body = 'Name: ' + data.get('name') + '\nWebsite-Typ: ' + data.get('type') + '\n\n' + data.get('message');
  window.location.href = 'mailto:' + window.WEBORA.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
});

const range = document.querySelector('#compare-range');
if (range) range.addEventListener('input', () => {
  range.closest('.compare').style.setProperty('--split', range.value + '%');
});
document.querySelectorAll('.choose-package').forEach(button => {
  button.addEventListener('click', () => {
    const type = document.querySelector('#inquiry select[name="type"]');
    if (!type) return;
    type.value = button.dataset.package;
    document.querySelector('#kontakt').scrollIntoView({behavior: 'smooth'});
    type.focus({preventScroll: true});
  });
});
