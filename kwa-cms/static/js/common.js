document.addEventListener('DOMContentLoaded', function () {
  // sidebar navi
  const nav = document.querySelectorAll('.sidebar-item');

  nav.forEach((item) => {
    const navBtn = item.querySelector('.sidebar-btn');

    navBtn.addEventListener('click', (e) => {
      item.classList.toggle('active');
      console.log('test');
    });
  });

  // file
  const fileInput = document.querySelectorAll('.file-input');

  fileInput.forEach(function (inputEl) {
    inputEl.addEventListener('change', function (event) {
      const el = event.target;
      const root = el.closest('.filefield-root');
      const fileSpan = root.querySelector('.filefield-name');

      if (!fileSpan) return;
      const files = el.files;
      fileSpan.textContent = files[0].name;
    });
  });

  // modal
  const modalOpenButton = document.querySelectorAll('.modal-open');

  modalOpenButton.forEach((button) => {
    button.addEventListener('click', function () {
      const targetId = this.dataset.targetId; // data-target-id 값
      const modalDiv = document.getElementById(targetId);

      if (modalDiv) {
        modalDiv.style.display = modalDiv.style.display === 'none' || modalDiv.style.display === '' ? 'flex' : 'none';
      }
    });
  });

  const closeButtons = document.querySelectorAll('.modal-close');
  closeButtons.forEach((button) => {
    button.addEventListener('click', function () {
      const modalDiv = this.closest('.modal-root');
      if (modalDiv) {
        modalDiv.style.display = 'none';
      }
    });
  });
});
