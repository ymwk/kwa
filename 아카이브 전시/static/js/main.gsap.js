gsap
  .timeline({ repeat: -1, repeatDelay: 1 })
  // 첫번째 단어 (화면 중앙)
  .set('.main-search-tit span:nth-child(1)', { display: 'block' })
  .fromTo(
    '.main-search-tit span:nth-child(1)',
    {
      y: 120,
      xPercent: -50,
      left: '50%',
      position: 'absolute',
    },
    {
      y: 0,
      xPercent: -50,
      left: '50%',
      duration: 0.4,
    }
  )
  .to('.main-search-tit span:nth-child(1)', { duration: 0.7, ease: 'none' })
  .to('.main-search-tit span:nth-child(1)', { y: -120, duration: 0.4 })

  // 두번째 단어
  .set('.main-search-tit span:nth-child(2)', { display: 'block' })
  .fromTo(
    '.main-search-tit span:nth-child(2)',
    {
      y: 120,
      xPercent: -50,
      left: '50%',
      position: 'absolute',
    },
    {
      y: 0,
      xPercent: -50,
      left: '50%',
      duration: 0.4,
    },
    '-=0.2'
  )
  .to('.main-search-tit span:nth-child(2)', { duration: 0.7, ease: 'none' })
  .to('.main-search-tit span:nth-child(2)', { y: -120, duration: 0.4 })

  // 세번째 단어
  .set('.main-search-tit span:nth-child(3)', { display: 'block' })
  .fromTo(
    '.main-search-tit span:nth-child(3)',
    {
      y: 120,
      xPercent: -50,
      left: '50%',
      position: 'absolute',
    },
    {
      y: 0,
      xPercent: -50,
      left: '50%',
      duration: 0.4,
    },
    '-=0.2'
  )
  .to('.main-search-tit span:nth-child(3)', { duration: 1, ease: 'none' })

  // === 첫/두번째 단어 재등장 ===
  .fromTo(
    '.main-search-tit span:nth-child(1), .main-search-tit span:nth-child(2)',
    {
      y: 0,
      xPercent: 50,
    },
    {
      duration: 0.1,
    }
  )
  .to(
    '.main-search-tit span',
    {
      position: 'static',
      left: 'auto',
      xPercent: 0,
      y: 0,
      duration: 1.2,
      ease: 'expo.out',
    },
    '-=0.1'
  )
  .to('.main-search-tit span', {
    duration: 3, // 가로 배치 유지
    ease: 'none',
  })
  // === 마지막: 위로 사라짐 ===
  .to('.main-search-tit span', {
    y: -120,
    duration: 0.6,
    stagger: 0.1, // 순차 사라짐
    ease: 'power2.in',
  })
  .set('.main-search-tit span', { display: 'none' }); // 완전 숨김
