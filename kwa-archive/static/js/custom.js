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


    // ✅ 상세검색 토글 (안전한 위임 + 형제 탐색)
(function () {
  // 상단 컨테이너
  const searchTop = document.querySelector('.portal-area.search-top');
  if (!searchTop) return;

  // 패널: 상단의 '다음 형제'로 가정
  let panel = searchTop.nextElementSibling;
  if (!panel || !panel.classList.contains('ditealsh-contain')) {
    // 혹시 구조가 다르면 전체 문서에서 백업 탐색
    panel = document.querySelector('.ditealsh-contain');
  }
  if (!panel) return;

  // 이벤트 위임: .keyword-utils 내부 버튼만 토글
  searchTop.addEventListener('click', (e) => {
    const btn = e.target.closest('.keyword-utils .btn-icon');
    if (!btn) return;

    // 토글은 패널에 직접 붙이는 방식으로 고정 (CSS 의존 최소화)
    const willOpen = !panel.classList.contains('is-open');
    panel.classList.toggle('is-open', willOpen);

    // 버튼 상태/접근성 동기화
    btn.classList.toggle('on', willOpen);
    btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');

    // 패널 접근성 (없어도 무방)
    if (!panel.id) panel.id = 'detailPanel';
    btn.setAttribute('aria-controls', panel.id);
    panel.setAttribute('aria-hidden', willOpen ? 'false' : 'true');
  });

  // ESC로 닫기
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel.classList.contains('is-open')) {
      panel.classList.remove('is-open');
      const btn = searchTop.querySelector('.keyword-utils .btn-icon');
      if (btn) {
        btn.classList.remove('on');
        btn.setAttribute('aria-expanded', 'false');
        btn.focus();
      }
      panel.setAttribute('aria-hidden', 'true');
    }
  });
})();
