
let isTamil = false;

// Tamil / English language switch
document.getElementById('languageBtn').addEventListener('click', () => {
  isTamil = !isTamil;

  document.querySelectorAll('[data-en][data-ta]').forEach((element) => {
    element.textContent = isTamil
      ? element.dataset.ta
      : element.dataset.en;
  });

  document.getElementById('languageBtn').textContent =
    isTamil ? 'English' : 'தமிழ்';

  document.documentElement.lang = isTamil ? 'ta' : 'en';
});


// Mobile navigation menu
const menuBtn = document.getElementById('menuBtn');
const mainNav = document.getElementById('mainNav');

menuBtn.addEventListener('click', () => {
  mainNav.classList.toggle('open');

  menuBtn.textContent =
    mainNav.classList.contains('open') ? '✕' : '☰';
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuBtn.textContent = '☰';
  });
});


// WhatsApp enquiry form
const businessWhatsApp = '919597641686';

document.getElementById('quoteForm').addEventListener('submit', (event) => {
  event.preventDefault();

  const name = document.getElementById('customerName').value.trim();
  const phone = document.getElementById('customerPhone').value.trim();
  const work = document.getElementById('workType').value;
  const details = document.getElementById('workDetails').value.trim();

  const message = [
    'Hello Susibala Wood Works!',
    '',
    `Name: ${name}`,
    `Customer phone: ${phone}`,
    `Work needed: ${work}`,
    `Details: ${details || 'Not provided'}`,
    '',
    'Location: Alagankulam, Ramanathapuram',
    'Please contact me with a quotation.'
  ].join('\n');

  const url =
    `https://wa.me/${businessWhatsApp}?text=${encodeURIComponent(message)}`;

  window.open(url, '_blank', 'noopener,noreferrer');
});


// Automatic copyright year
document.getElementById('year').textContent =
  new Date().getFullYear();
