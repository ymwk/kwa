(function () {
    const modalId = 'commonModal'; // popup.html 안에 있는 모달 id 기준
  
    function getModal() {
      return document.getElementById(modalId);
    }
  
    function openPopup(title, message, buttons) {
      const modal = getModal();
      if (!modal) {
        console.warn('[openPopup] modal element not found:', modalId);
        return;
      }
  
      const titleEl = modal.querySelector('#commonModalTitle');
      const bodyEl  = modal.querySelector('#commonModalBody');
      const footEl  = modal.querySelector('#commonModalFooter');

  
      if (titleEl) titleEl.innerHTML = title || '';
      if (bodyEl) bodyEl.innerHTML = message || '';
  
      if (footEl) {
        footEl.innerHTML = '';
        if (Array.isArray(buttons) && buttons.length > 0) {
          buttons.forEach(function (btn) {
            const el = document.createElement('button');
            el.type = 'button';
            el.className = btn.class || '';
            el.innerHTML = btn.label || '확인';
            el.addEventListener('click', function () {
              if (typeof btn.onClick === 'function') {
                btn.onClick();
              }
              closePopup();
            });
            footEl.appendChild(el);
          });
        }
      }
  
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  
    function closePopup() {
      const modal = getModal();
      if (!modal) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  
    // 닫기 버튼, 배경 클릭
    document.addEventListener('click', function (e) {
      const target = e.target;
      if (target.closest('[data-modal-close]')) {
        closePopup();
      }
    });
  
    // ESC 로 닫기
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closePopup();
      }
    });
  
    // ⭐ 여기 정말 중요: 전역으로 노출
    window.openPopup = openPopup;
    window.closePopup = closePopup;
  })();
  