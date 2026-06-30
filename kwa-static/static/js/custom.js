document.addEventListener('DOMContentLoaded', function () {
  const familyRoot = document.querySelector('.footer-dropdown');
  const familyBtn = familyRoot.querySelector('.dropdown-btn');

  familyBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    familyRoot.classList.toggle('open');
  });

  document.addEventListener('click', (e) => {
    e.target !== familyRoot ? familyRoot.classList.remove('open') : false;
  });

  const tabRoot = document.querySelectorAll('.main-tab-container');
  tabRoot.forEach((tab) => {
    const tabBtn = tab.querySelectorAll('.tab-btn');
    const tabCont = tab.querySelectorAll('.tab-contents');

    tabBtn.forEach((btn, index) => {
      btn.addEventListener('click', (e) => {
        tabCont.forEach((content) => {
          content.classList.remove('active');
        });

        tabBtn.forEach((content) => {
          content.classList.remove('active');
        });

        tabBtn[index].classList.add('active');
        tabCont[index].classList.add('active');
      });
    });
    
  });

});