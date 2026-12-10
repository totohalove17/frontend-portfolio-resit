'use strict';

const greeting = 'Радий бачити вас у моєму портфоліо!';
const greetingTarget = document.querySelector('#typed-greeting');
let greetingIndex = 0;

function typeGreeting() {
  if (!greetingTarget || greetingIndex >= greeting.length) return;
  greetingTarget.textContent += greeting[greetingIndex];
  greetingIndex += 1;
  window.setTimeout(typeGreeting, 55);
}

typeGreeting();

const searchInput = document.querySelector('#portfolio-search');
const searchableItems = [...document.querySelectorAll('[data-searchable]')];
const searchStatus = document.querySelector('#search-status');

searchInput?.addEventListener('input', () => {
  const query = searchInput.value.trim().toLocaleLowerCase('uk');
  let visibleCount = 0;

  searchableItems.forEach((item) => {
    const matches = item.textContent.toLocaleLowerCase('uk').includes(query);
    item.classList.toggle('search-hidden', Boolean(query) && !matches);
    item.classList.toggle('search-match', Boolean(query) && matches);
    if (matches) visibleCount += 1;
  });

  if (searchStatus) {
    searchStatus.textContent = query
      ? (visibleCount ? `Знайдено: ${visibleCount}` : 'Нічого не знайдено. Спробуйте інший запит.')
      : '';
  }
});

const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!formStatus) return;

  if (!contactForm.reportValidity()) {
    formStatus.textContent = 'Будь ласка, перевірте заповнення полів.';
    formStatus.classList.add('is-warning');
    return;
  }

  formStatus.textContent = 'Форма заповнена. Це демонстрація: повідомлення не було надіслано.';
  formStatus.classList.add('is-warning');
});
