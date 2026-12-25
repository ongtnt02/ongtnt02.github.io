/* ==========================================================================
   양평 목왕리 텃밭·세컨하우스 — 인터랙션
   - 텃밭 필지 선택 (면적·구획·특징 표시)
   - 모델 평면도 모달
   - 메일 문의 (mailto)
   ========================================================================== */
(function () {
  "use strict";

  var PARCELS = {
    "653-1": { area: "949㎡ · 287평", jimok: "전", plots: "텃1~2", n: "2구획", per: "약 144평",
      note: "현황도로변 · 역사문화환경보존지역" },
    "652": { area: "1,610㎡ · 487평", jimok: "답", plots: "텃3~5", n: "3구획", per: "약 162평",
      note: "현황도로변" },
    "653-2": { area: "2,298㎡ · 695평", jimok: "답", plots: "텃6~10", n: "5구획", per: "약 111평",
      note: "652를 둘러싸고 있음 · 652 경계 3m 통로" },
    "655": { area: "426㎡ · 129평", jimok: "답", plots: "텃11", n: "1구획", per: "약 92평",
      note: "남쪽 가장자리 3m 통로 · 일부 보전관리지역" },
    "654-3": { area: "612㎡ · 185평", jimok: "전", plots: "텃12", n: "1구획", per: "약 185평",
      note: "맹지 — 654-4 띠 통로로 진입" },
    "656": { area: "2,873㎡ · 869평", jimok: "전", plots: "텃13~18", n: "6구획", per: "128~143평",
      note: "남측 블록 접함 · 가운데 3m 통로" },
    "654-4": { area: "3,630㎡ · 1,098평", jimok: "전", plots: "텃19~25", n: "7구획", per: "108~127평",
      note: "띠 부분이 655까지 이어짐 · 본체 통로" }
  };

  var MODELS = {
    cube10: {
      name: "CUBE 10", pyeong: "10평형", slug: "cube10",
      size: "단독 9.80 × 3.50m",
      config: "거실 · 주방 · 방 · 화장실",
      desc: "농촌체류형 쉼터로 제작된 모델, 달콤한 휴식을 주는 체류형 쉼터 특화 모델입니다."
    },
    lego10: {
      name: "LEGO 10", pyeong: "10평형", slug: "lego10",
      size: "단독 9.80 × 3.50m · 복층 9.52 × 3.24m",
      config: "거실 · 주방 · 방(복층) · 화장실 · 다용도실",
      desc: "농촌체류형 쉼터로 제작된 모델, 쉼을 즐겁게 조립하는 나만의 놀이터 같은 공간 모델입니다."
    },
    amora10: {
      name: "AMORA 10", pyeong: "10평형 (TYPE 1·2)", slug: "amora10",
      size: "TYPE1 9.80 × 3.50m · TYPE2 10.60 × 3.24m",
      config: "거실 · 주방 · 방 · 화장실",
      desc: "1인 가구를 위한 아담한 나만의 공간을 즐길 수 있는 모델입니다."
    },
    nest12: {
      name: "NEST 12", pyeong: "12평형", slug: "nest12",
      size: "단독 12.00 × 3.50m",
      config: "거실 · 주방 · 방1 · 화장실 · 다용도실",
      desc: "자연스러운 곡선이 자연과 어우러져 전체적인 분위기가 조화로운 모델입니다."
    },
    forest12: {
      name: "FOREST 12/13.5", pyeong: "12·13.5평형 복층", slug: "forest12",
      size: "12 TYPE 9.52 × 3.24m + 4.30 × 3.24m(2F) · 13.5 TYPE 9.80 × 3.50m + 4.30 × 3.50m(2F)",
      config: "복층 — 평면도 시트 참고",
      desc: "3면의 대창이 숲속에 있는 듯 자연을 오롯이 느끼게 하는, 자연과 가장 가까운 모델입니다."
    },
    luna15: {
      name: "LUNA 15/17", pyeong: "15·17평형", slug: "luna15",
      size: "15 TYPE A동 6.50 × 3.24m · B동 9.52 × 3.24m / 17 TYPE A동 6.50 × 3.50m · B동 9.80 × 3.50m",
      config: "거실 · 주방 · 방 · 화장실",
      desc: "루나의 단층형, 실용적으로 모던한 나만의 공간을 위한 모델입니다."
    },
    lunahigh19: {
      name: "LUNA HIGH 19/21", pyeong: "19·21평형 복층", slug: "lunahigh19",
      size: "19 TYPE A동 6.50 × 3.24m(복층 3.70 × 3.24m) · B동 9.52 × 3.24m / 21 TYPE A동 6.50 × 3.50m(복층 3.70 × 3.50m) · B동 9.80 × 3.50m",
      config: "복층 — 평면도 시트 참고",
      desc: "생활공간의 분리와 높은 층고의 개방감이 뛰어나며 다락의 공간으로 실용적인 모델입니다."
    },
    prime20: {
      name: "PRIME 20", pyeong: "20평형", slug: "prime20",
      size: "A동 9.80 × 3.50m · B동 9.80 × 3.50m · 전체 9,800 × 7,000mm",
      config: "단층 — 거실 · 주방 · 다용도실 · 욕실1 · 침실1 · 침실2",
      desc: "단층 20평형으로 거실·주방·다용도실과 침실 2개, 욕실을 갖춘 실용적인 모델입니다."
    },
    prime24: {
      name: "PRIME 24", pyeong: "24평형", slug: "prime24",
      size: "A동 11.60 × 3.50m · B동 11.60 × 3.50m",
      config: "거실 · 주방 · 방1 · 방2 · 화장실 · 다용도실",
      desc: "자연의 감성을 담아, 툭 트인 채광으로 사계절 내내 쾌적한 공간의 모델입니다."
    },
    luna24: {
      name: "LUNA 24", pyeong: "24평형 복층", slug: "luna24",
      size: "A동 9.80 × 3.50m · B동 7.10 × 3.50m · 현관 1.70 × 1.50m · 다락 4.30 × 3.50m",
      config: "1F — 거실 · 주방 · 다용도실 · 욕실1 · 욕실2 · 침실 / 복층 — 침실(복층) · 창고(복층)",
      desc: "1층에 거실·주방·다용도실·욕실 2개와 침실, 복층에 침실과 창고를 둔 24평형 모델입니다."
    },
    frame27: {
      name: "FRAME 27", pyeong: "27평형 복층", slug: "frame27",
      size: "A동 9.80 × 3.50m · B동 6.50 × 3.50m · 1F/2F 복층",
      config: "복층 — 평면도 시트 참고",
      desc: "더 넓게, 2층형 세대 분리를 통해 각 세대 별 프라이빗한 생활이 가능한 모델입니다."
    }
  };

  var state = { parcel: "652" };

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ---------- 텃밭 필지 선택 ---------- */
  var elLabel = $("#selected-lot-label");
  var elComp = $("#selected-lot-comp");
  var elParcel = $("#r-parcel");
  var elArea = $("#r-area");
  var elJimok = $("#r-jimok");
  var elPlots = $("#r-plots");
  var elPer = $("#r-per");
  var elNote = $("#parcel-note");

  function render() {
    var p = PARCELS[state.parcel];
    if (!p) return;
    if (elLabel) elLabel.textContent = state.parcel + "번지";
    if (elComp) elComp.textContent = p.plots + " · " + p.n + " · " + p.area;
    if (elParcel) elParcel.textContent = state.parcel;
    if (elArea) elArea.textContent = p.area;
    if (elJimok) elJimok.textContent = p.jimok;
    if (elPlots) elPlots.textContent = p.plots + " · " + p.n;
    if (elPer) elPer.innerHTML = p.per + "<small>면적은 개략치(±10%)</small>";
    if (elNote) elNote.textContent = "특징: " + p.note + ". 필지별 소유 구분·분할 조건·분양가는 상담 시 안내드립니다.";

    $all(".lotmap .lot").forEach(function (g) {
      var sel = g.getAttribute("data-parcel") === state.parcel;
      g.classList.toggle("is-selected", sel);
      g.setAttribute("aria-pressed", sel ? "true" : "false");
    });
    $all(".parcel-table tbody tr").forEach(function (tr) {
      tr.classList.toggle("is-selected", tr.getAttribute("data-parcel") === state.parcel);
    });
  }

  function selectParcel(id) {
    if (PARCELS[id]) { state.parcel = id; render(); }
  }

  $all(".lotmap .lot").forEach(function (g) {
    g.addEventListener("click", function () { selectParcel(g.getAttribute("data-parcel")); });
    g.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectParcel(g.getAttribute("data-parcel"));
      }
    });
  });
  $all(".parcel-table tbody tr").forEach(function (tr) {
    tr.addEventListener("click", function () { selectParcel(tr.getAttribute("data-parcel")); });
  });

  /* ---------- 모달 ---------- */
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
        '<div class="price-line"><span>주택가</span><strong>상담 시 안내</strong></div>' +
        '<p class="small-note" style="margin-top:14px;">평면도·사양은 부경아리아 공개 자료 기준이며, 옵션과 설치 조건에 따라 달라질 수 있습니다. 현재 이 땅은 개발제한구역·상수원보호구역으로 주택을 지을 수 없으며, 모델 소개는 인허가 여건이 갖춰질 경우를 위한 상담용입니다.</p>' +
        "</div>"
      );
    });
  });

  /* ---------- 문의 메일 (mailto) ---------- */
  var form = $("#inquiry-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = ($("#f-name").value || "").trim() || "성함 미입력";
      var phone = ($("#f-phone").value || "").trim() || "연락처 미입력";
      var lot = $("#f-lot").value;
      var date = ($("#f-date").value || "").trim();
      var msg = ($("#f-msg").value || "").trim();

      var subject = "[양평 목왕리 텃밭·세컨하우스] 문의" + (name !== "성함 미입력" ? " — " + name : "") + (lot !== "미정" ? " · " + lot : "");
      var lines = [
        "안녕하세요, 양평 목왕리 텃밭·세컨하우스에 문의드립니다.",
        "",
        "성함: " + name,
        "연락처: " + phone,
        "관심 구획·필지: " + (lot === "미정" ? "미정 · 상담 후 결정" : lot),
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

  render();
})();
