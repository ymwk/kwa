(function () {
  const root = document.querySelector('.geo-map');
  if (!root) return;
  const stage = root.querySelector('.geo-map__stage');
  const mapBox = root.querySelector('.worldmap');
  const mapImg = mapBox.querySelector('.worldmap img, .worldmap svg'); 
  const marker = root.querySelector('.map-marker');
  const card = root.querySelector('.map-card');
  const list = root.querySelector('.country-list');
  let activeBtn = root.querySelector('.country[aria-selected="true"]');

  // 위경도 -> 픽셀 좌표 (equirectangular)
  function project(lat, lng, box) {
    // box: {x,y,width,height} (worldmap 이미지 영역 기준)
    const x = ((lng + 180) / 360) * box.width + box.x;
    const y = ((90 - lat) / 180) * box.height + box.y;
    return { x, y };
  }
  function getImageOffsetInStage() {
    const stageRect = stage.getBoundingClientRect();
    const imgRect = mapImg.getBoundingClientRect(); // img가 worldmap 안에서 어떻게 배치되든 OK
    return {
      x: imgRect.left - stageRect.left, // 스테이지 좌상단 기준 img 좌상단까지의 X
      y: imgRect.top  - stageRect.top,  // 스테이지 좌상단 기준 img 좌상단까지의 Y
      w: imgRect.width,
      h: imgRect.height
    };
  }
  function getMapRect() {
    // worldmap 내부 이미지/벡터의 content 영역(BCR)
    const r = mapImg.getBoundingClientRect();
    const s = stage.getBoundingClientRect();
    // stage 좌표계를 기준으로 반환
    return { x: r.left - s.left, y: r.top - s.top, width: r.width, height: r.height };
  }

  function formatNumber(n) {
    return Number(n).toLocaleString('ko-KR');
  }

  function updateCardFromDataset(btn) {
    const d = btn.dataset;
    card.querySelector('.map-card__code').textContent = d.iso || '';
    card.querySelector('.map-card__name').textContent = d.name || '';
    card.querySelector('.map-card__total').textContent = formatNumber(d.total || 0);

    // 항목이 없을 수도 있으니 안전하게 채우기
    const rows = card.querySelectorAll('.map-card__list .r');
    const labels = ['photo', 'audio', 'general', 'people', 'arch']; // data 키
    rows.forEach((row, i) => {
      const val = d[labels[i]] || 0;
      row.querySelector('dd').textContent = `${formatNumber(val)}건`;
    });
  }
  // function placeMarkerAndCard(x, y) {
  //   // 마커
  //   marker.style.left = `${x}px`;
  //   marker.style.top  = `${y}px`;

  //   // 카드 위치
  //   const gapX = 12, gapY = -10;
  //   card.style.left = `${x + gapX}px`;
  //   card.style.top  = `${y + gapY}px`;

  //   // 스테이지 경계 보정
  //   const stageRect = stage.getBoundingClientRect();
  //   const cw = card.offsetWidth, ch = card.offsetHeight;
  //   let left = x + gapX, top = y + gapY;

  //   if (left + cw > stageRect.width - 8) left = x - cw - gapX;
  //   if (left < 8) left = 8;
  //   if (top + ch > stageRect.height - 8) top = stageRect.height - ch - 8;
  //   if (top < 8) top = 8;

  //   card.style.left = `${left}px`;
  //   card.style.top  = `${top}px`;
  // }

  // function placeMarkerAndCard(lat, lng) {
  //   const box = getMapRect();
  //   const pt = project(Number(lat), Number(lng), box);

  //   // 마커 위치
  //   marker.style.left = `${pt.x}px`;
  //   marker.style.top  = `${pt.y}px`;

  //   // 카드 위치(기본: 마커 오른쪽 12px, 위로 10px)
  //   const cardGapX = 12, cardGapY = -10;
  //   const stageRect = stage.getBoundingClientRect();
  //   card.style.left = `${pt.x + cardGapX}px`;
  //   card.style.top  = `${pt.y + cardGapY}px`;

  //   // 화면 밖으로 튀어나가면 좌/상 보정
  //   // 폭/높이 계산 위해 잠시 보이도록
  //   const cw = card.offsetWidth, ch = card.offsetHeight;
  //   let left = pt.x + cardGapX;
  //   let top  = pt.y + cardGapY;

  //   if (left + cw > stageRect.width - 8) left = pt.x - cw - cardGapX; // 오른쪽 넘침 → 왼쪽에 배치
  //   if (left < 8) left = 8;
  //   if (top + ch > stageRect.height - 8) top = stageRect.height - ch - 8;
  //   if (top < 8) top = 8;

  //   card.style.left = `${left}px`;
  //   card.style.top  = `${top}px`;
  // }
  function placeMarkerAndCard(x, y) {
    // x,y는 "이미지 내부" 좌표(0,0=img 좌상단)라고 가정
    const imgOff = getImageOffsetInStage();

    // 이미지 기준 좌표를 스테이지 좌표로 변환
    const absX = imgOff.x + x;
    const absY = imgOff.y + y;

    // 마커
    marker.style.left = `${absX}px`;
    marker.style.top  = `${absY}px`;

    // 카드(마커 옆) — 기본 위치
    const gapX = 12, gapY = -10;
    let left = absX + gapX;
    let top  = absY + gapY;

    // 경계 보정: 이미지 영역을 우선으로 클램핑 (원하면 stage로 바꿀 수 있음)
    const cw = card.offsetWidth, ch = card.offsetHeight;
    const minX = imgOff.x + 8;
    const minY = imgOff.y + 8;
    const maxX = imgOff.x + imgOff.w - 8;
    const maxY = imgOff.y + imgOff.h - 8;

    if (left + cw > maxX) left = absX - cw - gapX;
    if (left < minX)      left = minX;
    if (top + ch > maxY)  top = maxY - ch;
    if (top < minY)       top = minY;

    card.style.left = `${left}px`;
    card.style.top  = `${top}px`;
  }

  function activate(btn) {
    // if (!btn) return;
    // if (activeBtn) activeBtn.setAttribute('aria-selected', 'false');
    // btn.setAttribute('aria-selected', 'true');
    // activeBtn = btn;

    // updateCardFromDataset(btn);
    // placeMarkerAndCard(btn.dataset.lat, btn.dataset.lng);
    if (!btn) return;
    if (activeBtn) activeBtn.setAttribute('aria-selected', 'false');
    btn.setAttribute('aria-selected', 'true');
    activeBtn = btn;

    updateCardFromDataset(btn);

    // ⬇️ 기존 lat/lng 대신 x, y 픽셀값 사용
    const x = Number(btn.dataset.x);
    const y = Number(btn.dataset.y);
    placeMarkerAndCard(x, y);
  }

  // 초기 배치(활성 국가가 지정되어 있으면 그걸로)
  function init() {
    if (!activeBtn) activeBtn = root.querySelector('.country');
    activate(activeBtn);
  }

  // 리스트 클릭
  list.addEventListener('click', (e) => {
    const btn = e.target.closest('.country');
    if (!btn) return;
    activate(btn);
  });

  // 리사이즈/로드 시 재배치(지도의 크기가 변하므로)
  window.addEventListener('resize', () => {
    if (activeBtn) placeMarkerAndCard(activeBtn.dataset.lat, activeBtn.dataset.lng);
  });

  // 이미지 로딩 이후 정확한 bbox 계산
  if (mapImg.tagName.toLowerCase() === 'img' && !mapImg.complete) {
    mapImg.addEventListener('load', init);
  } else {
    init();
  }
  // 이미지가 아직 로드 전이면 로드 후 초기화
if (mapImg && mapImg.tagName.toLowerCase() === 'img' && !mapImg.complete) {
  mapImg.addEventListener('load', () => { if (activeBtn) activate(activeBtn); });
}

// 리사이즈 시 재배치 (img 위치/크기 변동 반영)
window.addEventListener('resize', () => {
  if (!activeBtn) return;
  const x = Number(activeBtn.dataset.x);
  const y = Number(activeBtn.dataset.y);
  placeMarkerAndCard(x, y);
});
})();
