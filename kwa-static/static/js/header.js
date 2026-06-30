// 전체메뉴 open / close
const hamburger = document.querySelector('.btn-hamburger');
const nav = document.querySelector('.header-nav');
let currentY = window.scrollY || 0;
let scrollY = 0;

hamburger.addEventListener('click', () => {
  hamburger.classList.contains('open')
    ? ((scrollY = document.body.style.top),
      hamburger.classList.remove('open'),
      nav.classList.remove('open'),
      document.body.classList.remove('lock'),
      (document.body.style.cssText = ''),
      window.scrollTo({
        top: parseInt(scrollY || '0', 10) * -1,
      }))
    : ((currentY = window.scrollY),
      hamburger.classList.add('open'),
      nav.classList.add('open'),
      document.body.classList.add('lock'),
      (document.body.style.cssText = `top: -${currentY}px`));
});

// scroll header
const header = document.querySelector('.portal-header');
let beforeScrollY = window.scrollY || 0;
window.addEventListener('scroll', function () {
  let currentScrollY = window.scrollY;
  header.classList.toggle('sticky', beforeScrollY < currentScrollY && 50 < currentScrollY);
  beforeScrollY = currentScrollY;
});
