/* ==========================================================================
   파주 위전리 전원마을 — 인터랙션
   - 10필지 예상가 계산기 (순수 건축부지 / 도로지분 포함, 모델 선택)
   - 모델 평면도 · 도면 모달
   - 메일 문의 (mailto)
   ========================================================================== */
(function () {
  "use strict";

  var PYEONG = 3.305785;          // 1평 = 3.305785㎡
  var LAND_PER_PYEONG = 1600000;   // 토지 160만 원/평
  var ROAD_TOTAL_SQM = 803;        // 도로부지 803㎡ (242.9평)
  var ROAD_SHARE_SQM = ROAD_TOTAL_SQM / 10; // 80.3㎡ = 24.29평

  var CIRCLED = ["", "①", "②", "③", "④", "⑤", "⑥", "⑦", "⑧", "⑨", "⑩"];

  var PARCELS = [
    { id: 1, comp: "44-313 450 + 44-39 2", sqm: 452 },
    { id: 2, comp: "44-195 352 + 44-309 36", sqm: 388 },
    { id: 3, comp: "44-309 21 + 44-195 371", sqm: 392 },
    { id: 4, comp: "44-195 388 + 44-309 4", sqm: 392 },
    { id: 5, comp: "44-195 392", sqm: 392 },
    { id: 6, comp: "44-39 429", sqm: 429 },
    { id: 7, comp: "44-39 429", sqm: 429 },
    { id: 8, comp: "44-39 429", sqm: 429 },
    { id: 9, comp: "44-39 430", sqm: 430 },
    { id: 10, comp: "44-39 392", sqm: 392 }
  ];

  var MODELS = {
    cube10: {
      name: "CUBE 10", pyeong: "10평형", slug: "cube10",
      size: "단독 9.80 × 3.50m",
      config: "거실 · 주방 · 방 · 화장실",
      desc: "농촌체류형 쉼터로 제작된 모델, 달콤한 휴식을 주는 체류형 쉼터 특화 모델입니다.",
      price: null
    },
    lego10: {
      name: "LEGO 10", pyeong: "10평형", slug: "lego10",
      size: "단독 9.80 × 3.50m · 복층 9.52 × 3.24m",
      config: "거실 · 주방 · 방(복층) · 화장실 · 다용도실",
      desc: "농촌체류형 쉼터로 제작된 모델, 쉼을 즐겁게 조립하는 나만의 놀이터 같은 공간 모델입니다.",
      price: null
    },
    amora10: {
      name: "AMORA 10", pyeong: "10평형 (TYPE 1·2)", slug: "amora10",
      size: "TYPE1 9.80 × 3.50m · TYPE2 10.60 × 3.24m",
      config: "거실 · 주방 · 방 · 화장실",
      desc: "1인 가구를 위한 아담한 나만의 공간을 즐길 수 있는 모델입니다.",
      price: null
    },
    nest12: {
      name: "NEST 12", pyeong: "12평형", slug: "nest12",
      size: "단독 12.00 × 3.50m",
      config: "거실 · 주방 · 방1 · 화장실 · 다용도실",
      desc: "자연스러운 곡선이 자연과 어우러져 전체적인 분위기가 조화로운 모델입니다.",
      price: 65000000
    },
    forest12: {
      name: "FOREST 12/13.5", pyeong: "12·13.5평형 복층", slug: "forest12",
      size: "12 TYPE 9.52 × 3.24m + 4.30 × 3.24m(2F) · 13.5 TYPE 9.80 × 3.50m + 4.30 × 3.50m(2F)",
      config: "복층 — 평면도 시트 참고",
      desc: "3면의 대창이 숲속에 있는 듯 자연을 오롯이 느끼게 하는, 자연과 가장 가까운 모델입니다.",
      price: null
    },
    luna15: {
      name: "LUNA 15/17", pyeong: "15·17평형", slug: "luna15",
      size: "15 TYPE A동 6.50 × 3.24m · B동 9.52 × 3.24m / 17 TYPE A동 6.50 × 3.50m · B동 9.80 × 3.50m",
      config: "거실 · 주방 · 방 · 화장실",
      desc: "루나의 단층형, 실용적으로 모던한 나만의 공간을 위한 모델입니다.",
      price: null
    },
    lunahigh19: {
      name: "LUNA HIGH 19/21", pyeong: "19·21평형 복층", slug: "lunahigh19",
      size: "19 TYPE A동 6.50 × 3.24m(복층 3.70 × 3.24m) · B동 9.52 × 3.24m / 21 TYPE A동 6.50 × 3.50m(복층 3.70 × 3.50m) · B동 9.80 × 3.50m",
      config: "복층 — 평면도 시트 참고",
      desc: "생활공간의 분리와 높은 층고의 개방감이 뛰어나며 다락의 공간으로 실용적인 모델입니다.",
      price: null
    },
    prime20: {
      name: "PRIME 20", pyeong: "20평형", slug: "prime20",
      size: "A동 9.80 × 3.50m · B동 9.80 × 3.50m · 전체 9,800 × 7,000mm",
      config: "단층 — 거실 · 주방 · 다용도실 · 욕실1 · 침실1 · 침실2",
      desc: "단층 20평형으로 거실·주방·다용도실과 침실 2개, 욕실을 갖춘 실용적인 모델입니다.",
      price: null
    },
    prime24: {
      name: "PRIME 24", pyeong: "24평형", slug: "prime24",
      size: "A동 11.60 × 3.50m · B동 11.60 × 3.50m",
      config: "거실 · 주방 · 방1 · 방2 · 화장실 · 다용도실",
      desc: "자연의 감성을 담아, 툭 트인 채광으로 사계절 내내 쾌적한 공간의 모델입니다.",
      price: null
    },
    luna24: {
      name: "LUNA 24", pyeong: "24평형 복층", slug: "luna24",
      size: "A동 9.80 × 3.50m · B동 7.10 × 3.50m · 현관 1.70 × 1.50m · 다락 4.30 × 3.50m",
      config: "1F — 거실 · 주방 · 다용도실 · 욕실1 · 욕실2 · 침실 / 복층 — 침실(복층) · 창고(복층)",
      desc: "1층에 거실·주방·다용도실·욕실 2개와 침실, 복층에 침실과 창고를 둔 24평형 모델입니다.",
      price: null
    },
    frame27: {
      name: "FRAME 27", pyeong: "27평형 복층", slug: "frame27",
      size: "A동 9.80 × 3.50m · B동 6.50 × 3.50m · 1F/2F 복층",
      config: "복층 — 평면도 시트 참고",
      desc: "더 넓게, 2층형 세대 분리를 통해 각 세대 별 프라이빗한 생활이 가능한 모델입니다.",
      price: null
    }
  };

  var state = { lot: 3, includeRoad: false, model: "nest12" };

  /* ---------- helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function fmtWon(won) {
    var man = Math.round(won / 10000);
    if (man < 10000) return man.toLocaleString("ko-KR") + "만 원";
    var eok = Math.floor(man / 10000);
    var rem = man - eok * 10000;
    if (rem === 0) return eok + "억 원";
    return eok + "억 " + rem.toLocaleString("ko-KR") + "만 원";
  }

  function pyOf(sqm) { return sqm / PYEONG; }
  function round1(n) { return Math.round(n * 10) / 10; }
  function round1Str(n) { return round1(n).toFixed(1); }
  function landCost(sqm) { return Math.round(pyOf(sqm) * LAND_PER_PYEONG / 10000) * 10000; }

  /* ---------- calculator ---------- */
  var elLabel = $("#selected-lot-label");
  var elComp = $("#selected-lot-comp");
  var elArea = $("#r-area");
  var elLand = $("#r-land");
  var elHouse = $("#r-house");
  var elTotal = $("#r-total");
  var elModelHint = $("#model-hint");

  function render() {
    var p = PARCELS[state.lot - 1];
    var m = MODELS[state.model];
    var sqm = p.sqm + (state.includeRoad ? ROAD_SHARE_SQM : 0);
    var py = pyOf(sqm);
    var land = landCost(sqm);
    var houseText = m.price ? m.name + " · " + fmtWon(m.price) : m.name + " · 주택가 상담 시 안내";

    elLabel.textContent = CIRCLED[p.id] + "번 필지";
    elComp.textContent = "지번 구성 · 월롱면 위전리 " + p.comp;

    if (state.includeRoad) {
      elArea.innerHTML = round1Str(py) + "평 <small>건축 " + p.sqm + "㎡ + 도로 " + round1Str(ROAD_SHARE_SQM) + "㎡</small>";
    } else {
      elArea.innerHTML = round1Str(py) + "평 <small>" + p.sqm + "㎡</small>";
    }
    elLand.textContent = fmtWon(land);
    elHouse.textContent = houseText;

    if (m.price) {
      elTotal.innerHTML = fmtWon(land + m.price) + "<small>토지대 + " + m.name + " " + fmtWon(m.price) + "</small>";
    } else {
      elTotal.innerHTML = fmtWon(land) + "<small>토지대 기준 · " + m.name + " 주택가 상담 시 안내</small>";
    }

    if (elModelHint) {
      if (!m.price) {
        elModelHint.textContent = "1평 = 3.3058㎡, 토지 160만 원/평 기준입니다. " + m.name + "의 주택가는 상담 시 안내드리며, 위 금액은 토지대입니다. 도로지분은 도로부지 803㎡를 10필지에 균등 배분한 24.3평 기준입니다.";
      } else {
        elModelHint.textContent = "1평 = 3.3058㎡, 토지 160만 원/평 기준입니다. 도로지분은 도로부지 803㎡를 10필지에 균등 배분한 24.3평 기준이며, NEST 12 외 10개 모델의 주택가는 상담 시 안내드립니다. 부대토목비·인허가 비용 등 세부 조건도 상담 시 안내드립니다.";
      }
    }

    $all(".lotmap .lot").forEach(function (g) {
      var sel = Number(g.getAttribute("data-lot")) === state.lot;
      g.classList.toggle("is-selected", sel);
      g.setAttribute("aria-pressed", sel ? "true" : "false");
    });
    $all("#parcel-table tbody tr").forEach(function (tr) {
      var sel = Number(tr.getAttribute("data-lot")) === state.lot;
      tr.classList.toggle("is-selected", sel);
      tr.setAttribute("aria-selected", sel ? "true" : "false");
    });
  }

  function selectLot(id) {
    if (id >= 1 && id <= 10) { state.lot = id; render(); }
  }

  $all(".lotmap .lot").forEach(function (g) {
    g.addEventListener("click", function () { selectLot(Number(g.getAttribute("data-lot"))); });
    g.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectLot(Number(g.getAttribute("data-lot")));
      }
    });
  });

  $all("#parcel-table tbody tr").forEach(function (tr) {
    tr.addEventListener("click", function () { selectLot(Number(tr.getAttribute("data-lot"))); });
  });

  $all(".seg button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.includeRoad = btn.getAttribute("data-road") === "true";
      $all(".seg button").forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      render();
    });
  });

  var modelSelect = $("#model-select");
  if (modelSelect) {
    modelSelect.addEventListener("change", function () {
      state.model = modelSelect.value;
      render();
    });
  }

  /* ---------- modal ---------- */
  var modal = $("#modal");
  var modalContent = $("#modal-content");
  var lastFocus = null;

  function openModal(html) {
    lastFocus = document.activeElement;
    modalContent.innerHTML = html;
    modal.hidden = false;
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
    var closeBtn = $(".modal-close", modal);
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.hidden = true;
    modalContent.innerHTML = "";
    document.body.style.overflow = "";
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  modal.addEventListener("click", function (e) {
    if (e.target.closest("[data-close]")) closeModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
  });

  $all("[data-model]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var m = MODELS[btn.getAttribute("data-model")];
      if (!m) return;
      var priceHtml = m.price
        ? '<div class="price-line"><span>분양가</span><strong>' + fmtWon(m.price) + "</strong></div>"
        : '<div class="price-line"><span>주택가</span><strong>상담 시 안내</strong></div>';
      openModal(
        '<p class="modal-eyebrow">부경아리아 모듈러 라인업</p>' +
        '<h3 class="modal-title" id="modal-title">' + m.name + "</h3>" +
        '<p class="modal-meta">' + m.pyeong + " · " + m.size + "</p>" +
        '<img class="modal-img" src="assets/plan-' + m.slug + '.jpg" width="756" height="718" alt="' + m.name + ' 평면도 시트 — 3D 내부 투시도와 치수 평면도, 제조·단열·마감 스펙">' +
        '<div class="modal-body">' +
        "<p>" + m.desc + "</p>" +
        '<ul class="spec-list">' +
        "<li><span>구성</span>" + m.config + "</li>" +
        "<li><span>크기</span>" + m.size + "</li>" +
        "</ul>" +
        priceHtml +
        '<p class="small-note" style="margin-top:14px;">평면도·사양은 부경아리아 공개 자료 기준이며, 옵션과 설치 조건에 따라 달라질 수 있습니다. 토지+주택 예상가는 위 계산기에서 확인하실 수 있습니다.</p>' +
        "</div>"
      );
    });
  });

  var PLANS = {
    dev: {
      eyebrow: "도면 열람",
      title: "개발예정계획도",
      meta: "경기도 파주시 월롱면 위전리 일대 · S = 1:1,500 · 수이엔씨타운플래닝주식회사 (Tel 031-944-1845)",
      img: "assets/plan-dev.jpg",
      alt: "개발예정계획도 — 개발예정지, 1·2차 사업부지, 진입도로, 등고선 25~70m",
      body: "<p>파주시 월롱면 위전리 일대의 개발예정계획도입니다. 주황색 음영이 개발예정지, 그 아래로 1·2차 사업부지가 도면에 표기되어 있습니다. 등고선은 25.0m에서 70.0m까지로, 동쪽(약 55~70m)에서 서쪽(약 25~35m)으로 완만하게 낮아지는 지형입니다.</p><p class=\"small-note\">Note — 1. 공사 시공 전 필히 경계측량을 실시할 것. 2. 정확한 지적선 및 면적은 지적측량 성과도에 의함.</p>"
    },
    parcel: {
      eyebrow: "도면 열람",
      title: "구적도",
      meta: "경기도 파주시 월롱면 위전리 44-39번지 외 · S = 1:600 · 수이엔씨타운플래닝주식회사",
      img: "assets/plan-parcel.jpg",
      alt: "구적도 — 건축부지 10필지 4,125㎡, 도로부지 803㎡, 지적면적 및 부지면적 구적표",
      body: "<p><strong>건축부지 10필지</strong> — 지목 전부 임(임야), 부지면적 합계 4,125㎡(1,247.8평). 필지별 면적은 388㎡(117.4평)에서 452㎡(136.7평)입니다.</p><p><strong>도로부지</strong> — 44-39(82), 44-232(86), 44-308(475), 44-311(20), 44-312(133), 44-313(7) 합계 803㎡(242.9평). 10필지에 균등 배분하면 필지당 80.3㎡(24.3평)입니다.</p><p class=\"small-note\">Note — 1. 공사 시공 전 필히 경계측량을 실시할 것. 2. 정확한 지적선 및 면적은 지적측량 성과도에 의함.</p>"
    }
  };

  $all("[data-plan]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var p = PLANS[btn.getAttribute("data-plan")];
      if (!p) return;
      openModal(
        '<p class="modal-eyebrow">' + p.eyebrow + "</p>" +
        '<h3 class="modal-title" id="modal-title">' + p.title + "</h3>" +
        '<p class="modal-meta">' + p.meta + "</p>" +
        '<img class="modal-img" src="' + p.img + '" alt="' + p.alt + '">' +
        '<div class="modal-body">' + p.body + "</div>"
      );
    });
  });

  /* ---------- vision plan zoom (v3 조감도·가분할·오버레이) ---------- */
  var ZOOMS = {
    "masterplan-45deg": {
      eyebrow: "개발 예상 진행 · 계획도 정합 구상",
      title: "45° 사선 조감도",
      meta: "AI 콘셉트 조감도 · 실제 측량·인허가 도면과 다를 수 있음",
      img: "assets/masterplan-45deg.jpg",
      alt: "45도 사선에서 내려다본 파주 위전리 마스터플랜 AI 콘셉트 조감도",
      body: "<p>개발예정계획도 경계에 위성 지형을 정합해, 시범 10필지(1차·구적도)와 확장 21필지(2차 사업부지·개발예정지 구상)에 부경아리아 모듈러 모델을 배치하고 도로를 모두 연결한 구상입니다.</p><p class=\"small-note\">AI 콘셉트 조감도이며 실제 측량·인허가 도면과 다를 수 있습니다. 경계·도로·필지 수는 도면 판독값에 따른 구상입니다.</p>"
    },
    "masterplan-topdown": {
      eyebrow: "개발 예상 진행 · 계획도 정합 구상",
      title: "90° 수직 정사 조감도",
      meta: "AI 콘셉트 조감도 · 실제 측량·인허가 도면과 다를 수 있음",
      img: "assets/masterplan-topdown.jpg",
      alt: "90도 수직 정사로 내려다본 파주 위전리 마스터플랜 AI 콘셉트 조감도",
      body: "<p>같은 구상을 위에서 수직으로 내려다본 모습입니다. 기존 마을길과 44-312 진입로, 계곡부 순환도로, 남북 본선도로가 하나로 이어집니다.</p><p class=\"small-note\">AI 콘셉트 조감도이며 실제 측량·인허가 도면과 다를 수 있습니다.</p>"
    },
    "masterplan-draft": {
      eyebrow: "개발 예상 진행 · 계획도 정합 구상",
      title: "가분할 · 도로망 드래프트",
      meta: "AI 콘셉트 구상도 · 실제 측량·인허가 도면과 다를 수 있음",
      img: "assets/masterplan-draft.jpg",
      alt: "시범 10필지와 확장 21필지의 가분할 및 도로 연결, 모델 배치를 표시한 드래프트 평면도",
      body: "<p>남쪽 ①~⑩ 10필지가 시범 10필지(1차·구적도), 북쪽·계곡부의 W1~W6·E1~E7·B1~B8 21필지가 확장 필지(2차 사업부지·개발예정지 구상)입니다. 필지별 모델과 도로망(총 연장 약 847m, 폭 5.0~5.7m)을 표시했습니다.</p><p class=\"small-note\">도로 전 구간이 하나로 연결되고 31개 필지가 모두 도로에 접하도록 그린 구상이며, 실제 측량·인허가 도면과 다를 수 있습니다.</p>"
    },
    "masterplan-overlay": {
      eyebrow: "개발 예상 진행 · 계획도 정합 구상",
      title: "계획도 · 위성 정합 검수",
      meta: "AI 콘셉트 정합 이미지 · 실제 측량·인허가 도면과 다를 수 있음",
      img: "assets/masterplan-overlay.jpg",
      alt: "개발예정계획도를 위성 지형에 겹쳐 경계 정합을 확인한 오버레이 이미지",
      body: "<p>개발예정계획도(수이엔씨타운플래닝주식회사, S=1:1,500)를 위성 지형에 겹쳐 경계 정합을 확인한 검수 이미지입니다. 붉은 주황 영역이 계획도상 개발예정지, 짙은 녹색 띠가 녹지띠입니다.</p><p class=\"small-note\">위성 영상만으로 지형 정합을 독립 검증한 것은 아니며, 정확한 지적경계·면적은 지적측량 성과도와 인허가 도서로 확정됩니다.</p>"
    }
  };

  $all("[data-zoom]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var z = ZOOMS[btn.getAttribute("data-zoom")];
      if (!z) return;
      openModal(
        '<p class="modal-eyebrow">' + z.eyebrow + "</p>" +
        '<h3 class="modal-title" id="modal-title">' + z.title + "</h3>" +
        '<p class="modal-meta">' + z.meta + "</p>" +
        '<img class="modal-img modal-img--tall" src="' + z.img + '" alt="' + z.alt + '">' +
        '<div class="modal-body">' + z.body + "</div>"
      );
    });
  });

  /* ---------- inquiry mailto ---------- */
  var form = $("#inquiry-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = ($("#f-name").value || "").trim() || "성함 미입력";
      var phone = ($("#f-phone").value || "").trim() || "연락처 미입력";
      var lot = $("#f-lot").value;
      var date = ($("#f-date").value || "").trim();
      var msg = ($("#f-msg").value || "").trim();

      var subject = "[파주 위전리 전원마을] 문의" + (name !== "성함 미입력" ? " — " + name : "") + (lot !== "미정" ? " · " + lot + "번 필지" : "");
      var lines = [
        "안녕하세요, 파주 위전리 전원마을에 문의드립니다.",
        "",
        "성함: " + name,
        "연락처: " + phone,
        "관심 필지: " + (lot === "미정" ? "미정 · 상담 후 결정" : lot + "번 필지"),
        "방문 희망일: " + (date || "미정"),
        "",
        "문의 내용:",
        (msg || "(자유롭게 작성해 주세요)")
      ];
      var href = "mailto:ongtnt02@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
      var note = $("#form-note");
      if (note) note.textContent = "메일 앱을 여는 중입니다. 메일 앱이 열리지 않으면 ongtnt02@gmail.com 으로 직접 보내 주세요.";
      window.location.href = href;
    });
  }

  /* ---------- init ---------- */
  render();
})();
