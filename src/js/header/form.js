const head__btn = document.querySelector('.head__btn');
const head__modalForm = document.querySelector('.head__modal-form');
const head__btnForm = document.querySelector('.head__btn-form');

if (head__btn) {
  head__btn.addEventListener('click', () => {
    head__modalForm.classList.add('head__show');
  });
}

if (head__btnForm) {
  head__btnForm.addEventListener('click', () => {
    head__modalForm.classList.remove('head__show');
  });
}
