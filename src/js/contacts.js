const btnOpen = document.querySelector('.contacts__btn-open');
const modal = document.querySelector('.contacts__modal');
const btnClose = document.querySelector('.contacts__btn-close');
const animeBlock = document.querySelector('.contacts__anime-block');

const toggleActive = (element, isActive) => {
  if (isActive) {
    element.classList.add('active');
  } else {
    element.classList.remove('active');
  }
};

const openModal = () => {
  toggleActive(btnOpen, true);
  toggleActive(modal, true);
  toggleActive(animeBlock, true);
};

const closeModal = () => {
  toggleActive(btnOpen, false);
  toggleActive(modal, false);
  toggleActive(animeBlock, false);
};

btnOpen.addEventListener('click', openModal);
btnClose.addEventListener('click', closeModal);
animeBlock.addEventListener('click', (e) => {
  if (e.target === animeBlock) {
    closeModal();
  }
});

