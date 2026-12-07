const menuButton = document.getElementById('menuButton');
const navLinks = document.getElementById('navLinks');

menuButton.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('mobile-open');
  navLinks.classList.toggle('hidden', !isOpen);
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('mobile-open');
    if (window.innerWidth < 768) navLinks.classList.add('hidden');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();

  const form = new FormData(event.currentTarget);
  const subject = `WISH IT Website Enquiry - ${form.get('service')}`;
  const body = `Name: ${form.get('name')}\nEmail: ${form.get('email')}\nService: ${form.get('service')}\n\nMessage:\n${form.get('message')}`;
  const outlookComposeUrl = new URL('https://outlook.live.com/mail/0/deeplink/compose');

  outlookComposeUrl.searchParams.set('to', 'wishit.lk@outlook.com');
  outlookComposeUrl.searchParams.set('subject', subject);
  outlookComposeUrl.searchParams.set('body', body);

  document.getElementById('formNote').textContent =
    'Outlook is opening with your enquiry. Please review it and press Send to deliver your email.';
  window.location.assign(outlookComposeUrl.toString());
});
