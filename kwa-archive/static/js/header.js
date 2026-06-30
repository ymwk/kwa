// 전체메뉴 open / close
(function () {
  const hamburger = document.querySelector('.btn-hamburger');
  const nav = document.querySelector('.header-nav');
  const closeBtn = document.querySelector('.header-nav__close');

  if (!hamburger || !nav) return;

  let currentY = window.scrollY || 0;
  let scrollY = 0;

  function openMenu() {
    currentY = window.scrollY;

    hamburger.classList.add('open');
    nav.classList.add('open');

    hamburger.setAttribute('aria-expanded', 'true');
    nav.setAttribute('aria-hidden', 'false');

    document.body.classList.add('lock');
    document.body.style.cssText = `top: -${currentY}px`;
  }

  function closeMenu() {
    scrollY = document.body.style.top;

    hamburger.classList.remove('open');
    nav.classList.remove('open');

    hamburger.setAttribute('aria-expanded', 'false');
    nav.setAttribute('aria-hidden', 'true');

    document.body.classList.remove('lock');
    document.body.style.cssText = '';

    window.scrollTo({ top: parseInt(scrollY || '0', 10) * -1 });
  }

  hamburger.addEventListener('click', () => {
    hamburger.classList.contains('open') ? closeMenu() : openMenu();
  });

  // 닫기 버튼
  if (closeBtn) {
    closeBtn.addEventListener('click', closeMenu);
  }


  // ESC 닫기
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && hamburger.classList.contains('open')) closeMenu();
  });
})();
