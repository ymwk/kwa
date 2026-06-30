// static/js/signup.js
document.addEventListener('DOMContentLoaded', function () {
    const root = document.getElementById('signupRoot');
    if (!root) return;
  
    const totalSteps = 4;
    let currentStep = 1;
  
    const stepSections = document.querySelectorAll('.signup-step');
    const stepItems = document.querySelectorAll('.signup-steps__item');
  
    function updateSteps(step) {
      currentStep = step;
  
      // signup--stepX 클래스 변경
      root.className = root.className.replace(/signup--step\d/g, '').trim();
      root.classList.add('signup--step' + step);
  
      // 섹션 show/hide
      stepSections.forEach(function (sec) {
        sec.hidden = String(step) !== sec.dataset.step;
      });
  
      // 상단 진행 표시
      stepItems.forEach(function (item) {
        const s = Number(item.dataset.step);
        item.classList.remove('signup-steps__item--current', 'signup-steps__item--complete');
  
        if (s < step) {
          item.classList.add('signup-steps__item--complete');
        } else if (s === step) {
          item.classList.add('signup-steps__item--current');
        }
      });
    }
  
    /* ---------- STEP 1 : 유형 선택 ---------- */
  
    // 일반 회원가입 유형 선택 → 2단계로
    document.querySelectorAll('.js-signup-type').forEach(function (btn) {
      btn.addEventListener('click', function () {
        updateSteps(2);
      });
    });
  
    /* ---------- STEP 2 : 약관 동의 ---------- */
  
    const agreeAll = document.getElementById('agreeAll');
    const termsForm = document.getElementById('termsForm');
  
    function validateTerms() {
      if (!termsForm) return true;
      const requiredChecks = termsForm.querySelectorAll('.terms-check[data-required="true"]');
      let ok = true;
      requiredChecks.forEach(function (chk) {
        if (!chk.checked) ok = false;
      });
  
      if (!ok) {
        alert('필수 약관에 모두 동의해야 다음 단계로 진행할 수 있습니다.');
      }
      return ok;
    }
  
    if (agreeAll && termsForm) {
      const termChecks = termsForm.querySelectorAll('.terms-check');
      agreeAll.addEventListener('change', function () {
        termChecks.forEach(function (chk) {
          chk.checked = agreeAll.checked;
        });
      });
  
      // "다음" 버튼
      const btnNextTerms = document.querySelector('.js-next-from-terms');
      if (btnNextTerms) {
        btnNextTerms.addEventListener('click', function () {
          if (validateTerms()) {
            updateSteps(3);
          }
        });
      }
    }
  
    /* 이전 단계 버튼 (공통) */
    document.querySelectorAll('.js-prev-step').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const target = Number(btn.dataset.targetStep || 1);
        updateSteps(target);
      });
    });
  
    /* ---------- STEP 3 : 회원정보 등록 ---------- */
  
    const memberForm = document.getElementById('memberForm');
    const idInput = document.getElementById('memberId');
    const pwInput = document.getElementById('memberPw');
    const pw2Input = document.getElementById('memberPwConfirm');
    const nameInput = document.getElementById('memberName');
    const m1 = document.getElementById('mobile1');
    const m2 = document.getElementById('mobile2');
    const m3 = document.getElementById('mobile3');
    const emailId = document.getElementById('emailId');
    const emailDomain = document.getElementById('emailDomain');
    const emailSelect = document.getElementById('emailSelect');
  
    if (emailSelect) {
      emailSelect.addEventListener('change', function () {
        emailDomain.value = this.value;
      });
    }
  
    function setError(name, msg) {
      if (!memberForm) return;
      const el = memberForm.querySelector('.form-error[data-error-for="' + name + '"]');
        if (el) {
            if (msg) {
            el.textContent = msg;
            el.style.display = 'block';   // ← 에러가 있을 때 표시
            } else {
            el.textContent = '';
            el.style.display = 'none';    // ← 에러가 없으면 숨김
            }
        }
    }
  
    function clearErrors() {
      if (!memberForm) return;
      memberForm.querySelectorAll('.form-error').forEach(function (el) {
        el.textContent = '';
      });
    }
  
    function validateMember() {
      if (!memberForm) return true;
      let valid = true;
      clearErrors();
  
      // 비밀번호: 9~12, 영문/숫자/특수문자 조합
      const pw = pwInput.value;
      const pwReg = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[!@#$%^&*()_+\-={}[\]|;:'",.<>/?]).{9,12}$/;
      if (!pwReg.test(pw)) {
        setError('memberPw', '비밀번호는 9~12자의 영문, 숫자, 특수문자를 모두 포함해야 합니다.');
        valid = false;
      }
  
      if (pw !== pw2Input.value) {
        setError('memberPwConfirm', '비밀번호가 일치하지 않습니다.');
        valid = false;
      }
  
      if (!nameInput.value.trim()) {
        setError('memberName', '이름을 입력해주세요.');
        valid = false;
      }
  
      const mobile = (m1.value + m2.value + m3.value).replace(/[^0-9]/g, '');
      if (!/^01[0-9]{8,9}$/.test(mobile)) {
        setError('mobile', '휴대폰번호를 정확히 입력해주세요.');
        valid = false;
      }
  
      const email = emailId.value.trim() + '@' + emailDomain.value.trim();
      const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailReg.test(email)) {
        setError('email', '이메일 주소를 정확히 입력해주세요.');
        valid = false;
      }
  
      if (!valid) {
        alert('입력값을 다시 확인해주세요.');
      }
      return valid;
    }
  
    const btnSubmitMember = document.querySelector('.js-submit-member');
    if (btnSubmitMember) {
      btnSubmitMember.addEventListener('click', function () {
        if (!validateMember()) return;
  
        // TODO: 실제 서버로 전송하려면 여기서 fetch/폼 submit 처리
        // 현재는 화면만 4단계로 전환
        updateSteps(4);
      });
    }
  
    /* ---------- 카카오 주소검색 ---------- */
  
    const btnPostcode = document.getElementById('btnSearchPostcode');
  
    function openPostcode() {
      if (!window.daum || !window.daum.Postcode) {
        alert('주소 검색 서비스를 불러오지 못했습니다. 잠시 후 다시 시도해주세요.');
        return;
      }
  
      new daum.Postcode({
        oncomplete: function (data) {
          const zonecode = data.zonecode;
          const address = data.roadAddress || data.jibunAddress;
  
          const postEl = document.getElementById('memberPostcode');
          const addrEl = document.getElementById('memberAddress');
          const detailEl = document.getElementById('memberAddressDetail');
  
          if (postEl) postEl.value = zonecode;
          if (addrEl) addrEl.value = address;
          if (detailEl) detailEl.focus();
        }
      }).open();
    }
  
    if (btnPostcode) {
      btnPostcode.addEventListener('click', openPostcode);
    }
  
    // 전역에서 필요하면 사용
    window.openPostcode = openPostcode;
  });
  