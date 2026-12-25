/* ==========================================================================
   양평 목왕리 전원주택단지 — 인터랙션
   - 앞쪽 전답·대지 34필지 선택 (구역·면적·평·특징 표시)
   - 뒤쪽 그린벨트 텃밭 필지 선택 (면적·구획·특징 표시)
   - 주택 타입(NEST 12 · LUNA 15·17) 사진·평면도 모달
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

  var TYPES = {
    nest12: {
      num: "TYPE 01", name: "NEST 12", pyeong: "12평형", size: "단독 12.00 × 3.50m",
      config: "거실 · 주방 · 방1 · 화장실 · 다용도실",
      desc: "자연스러운 곡선이 자연과 어우러져 전체적인 분위기가 조화로운 모델입니다. 은회색의 둥근 모서리 외관에 통창과 목재 데크가 어울립니다.",
      plan: "assets/plan-nest12.jpg",
      planAlt: "NEST 12 평면도 — 3D 내부 투시도와 치수 평면도, 제조·단열·마감 스펙",
      planCaption: "평면도 — 3D 내부 투시도와 치수 평면도(단독 12.00 × 3.50m)",
      photos: [
        { src: "assets/village-nest12.jpg", caption: "각도 1 — 단지 도로 쪽 사선 뷰",
          alt: "NEST 12 외관 콘셉트 이미지 1 — 은회색 둥근 모서리 단층 주택, 목재 데크와 돌담 정원, 소하천과 마을이 보이는 노을 사선 뷰" },
        { src: "assets/village-nest12-alt.jpg", caption: "각도 2 — 마당·데크 근경",
          alt: "NEST 12 외관 콘셉트 이미지 2 — 잔디 마당에서 바라본 은회색 둥근 모서리 주택, 목재 데크와 테이블, 자갈길" }
      ]
    },
    luna15: {
      num: "TYPE 02", name: "LUNA 15·17", pyeong: "15·17평형", size: "15 TYPE A동 6.50 × 3.24m · B동 9.52 × 3.24m / 17 TYPE A동 6.50 × 3.50m · B동 9.80 × 3.50m",
      config: "거실 · 주방 · 방 · 화장실",
      desc: "루나의 단층형, 실용적으로 모던한 나만의 공간을 위한 모델입니다. 코르텐 색의 ㄱ자형 외관에 퍼골라가 있는 마당이 어울립니다.",
      plan: "assets/plan-luna15.jpg",
      planAlt: "LUNA 15·17 평면도 — ㄱ자형 3D 내부 투시도와 15·17 TYPE 치수 평면도, 제조·단열·마감 스펙",
      planCaption: "평면도 — ㄱ자형 3D 내부 투시도와 15·17 TYPE 치수 평면도",
      photos: [
        { src: "assets/village-luna17.jpg", caption: "각도 1 — 단지 도로 쪽 사선 뷰",
          alt: "LUNA 15·17 외관 콘셉트 이미지 1 — 코르텐 색 ㄱ자형 단층 주택과 퍼골라, 꽃과 수목을 심은 정원, 단지 도로 사선 뷰" },
        { src: "assets/village-luna17-alt.jpg", caption: "각도 2 — 정원·퍼골라 근경",
          alt: "LUNA 15·17 외관 콘셉트 이미지 2 — 정원에서 바라본 코르텐 ㄱ자형 주택과 퍼골라, 데크 테이블, 수국과 자갈길" }
      ]
    }
  };

  /* 앞쪽 전답·대지 34필지 (가분할 면적표, 개략치 ±10%) */
  var FRONT = {
    1: { block: "C구역 · 상단", area: "315㎡", pyeong: "95.4평", note: "" },
    2: { block: "C구역 · 상단", area: "272㎡", pyeong: "82.4평", note: "" },
    3: { block: "C구역 · 상단", area: "272㎡", pyeong: "82.4평", note: "" },
    4: { block: "C구역 · 상단", area: "315㎡", pyeong: "95.4평", note: "" },
    5: { block: "A구역 · 북측", area: "302㎡", pyeong: "91.3평", note: "" },
    6: { block: "A구역 · 북측", area: "302㎡", pyeong: "91.3평", note: "" },
    7: { block: "A구역 · 북측", area: "264㎡", pyeong: "79.7평", note: "" },
    8: { block: "A구역 · 북측", area: "302㎡", pyeong: "91.3평", note: "" },
    9: { block: "A구역 · 북측", area: "264㎡", pyeong: "79.7평", note: "" },
    10: { block: "A구역 · 북측", area: "302㎡", pyeong: "91.3평", note: "" },
    11: { block: "A구역 · 북측", area: "264㎡", pyeong: "79.7평", note: "" },
    12: { block: "A구역 · 북측", area: "264㎡", pyeong: "79.7평", note: "" },
    13: { block: "A구역 · 북측", area: "616㎡", pyeong: "186.3평", note: "1차 허가 대지(651-1) · 단독주택 1동(연면적 99.22㎡)·진출입로 384㎡ 허가 · 모델하우스 겸용 계획" },
    14: { block: "A구역 · 북측", area: "264㎡", pyeong: "79.7평", note: "" },
    15: { block: "A구역 · 북측", area: "250㎡", pyeong: "75.6평", note: "1차 진출입로 인접" },
    16: { block: "A구역 · 북측", area: "264㎡", pyeong: "79.7평", note: "1차 진출입로 인접" },
    17: { block: "A구역 · 북측", area: "250㎡", pyeong: "75.6평", note: "1차 진출입로 인접" },
    18: { block: "B구역 · 남측", area: "280㎡", pyeong: "84.7평", note: "교량·진출입로 인접" },
    19: { block: "B구역 · 남측", area: "280㎡", pyeong: "84.7평", note: "" },
    20: { block: "B구역 · 남측", area: "305㎡", pyeong: "92.3평", note: "662-1 자리" },
    21: { block: "B구역 · 남측", area: "280㎡", pyeong: "84.7평", note: "" },
    22: { block: "B구역 · 남측", area: "280㎡", pyeong: "84.7평", note: "" },
    23: { block: "B구역 · 남측", area: "280㎡", pyeong: "84.7평", note: "" },
    24: { block: "B구역 · 남측", area: "305㎡", pyeong: "92.3평", note: "" },
    25: { block: "B구역 · 남측", area: "280㎡", pyeong: "84.7평", note: "" },
    26: { block: "B구역 · 남측", area: "305㎡", pyeong: "92.3평", note: "" },
    27: { block: "B구역 · 남측", area: "280㎡", pyeong: "84.7평", note: "" },
    28: { block: "B구역 · 남측", area: "305㎡", pyeong: "92.3평", note: "" },
    29: { block: "B구역 · 남측", area: "280㎡", pyeong: "84.7평", note: "" },
    30: { block: "B구역 · 남측", area: "305㎡", pyeong: "92.3평", note: "" },
    31: { block: "B구역 · 남측", area: "280㎡", pyeong: "84.7평", note: "" },
    32: { block: "B구역 · 남측", area: "305㎡", pyeong: "92.3평", note: "" },
    33: { block: "B구역 · 남측", area: "305㎡", pyeong: "92.3평", note: "" },
    34: { block: "B구역 · 남측", area: "305㎡", pyeong: "92.3평", note: "" }
  };

  var state = { parcel: "652", front: 13 };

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

    $all(".lotmap--garden .lot").forEach(function (g) {
      var sel = g.getAttribute("data-parcel") === state.parcel;
      g.classList.toggle("is-selected", sel);
      g.setAttribute("aria-pressed", sel ? "true" : "false");
    });
    $all(".parcel-table[data-table=\"garden\"] tbody tr").forEach(function (tr) {
      tr.classList.toggle("is-selected", tr.getAttribute("data-parcel") === state.parcel);
    });
  }

  function selectParcel(id) {
    if (PARCELS[id]) { state.parcel = id; render(); }
  }

  $all(".lotmap--garden .lot").forEach(function (g) {
    g.addEventListener("click", function () { selectParcel(g.getAttribute("data-parcel")); });
    g.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectParcel(g.getAttribute("data-parcel"));
      }
    });
  });
  $all(".parcel-table[data-table=\"garden\"] tbody tr").forEach(function (tr) {
    tr.addEventListener("click", function () { selectParcel(tr.getAttribute("data-parcel")); });
  });

  /* ---------- 앞쪽 34필지 선택 ---------- */
  var fpLabel = $("#fp-label");
  var fpComp = $("#fp-comp");
  var fpNum = $("#fp-num");
  var fpBlock = $("#fp-block");
  var fpArea = $("#fp-area");
  var fpPyeong = $("#fp-pyeong");
  var fpNote = $("#fp-note");

  function renderFront() {
    var f = FRONT[state.front];
    if (!f) return;
    if (fpLabel) fpLabel.textContent = state.front + "번 필지";
    if (fpComp) fpComp.textContent = f.block + " · " + f.area + " · " + f.pyeong;
    if (fpNum) fpNum.textContent = String(state.front);
    if (fpBlock) fpBlock.textContent = f.block;
    if (fpArea) fpArea.textContent = f.area;
    if (fpPyeong) fpPyeong.innerHTML = f.pyeong + "<small>면적은 개략치(±10%)</small>";
    if (fpNote) fpNote.textContent = "특징: " + (f.note ? f.note + ". " : "") + "면적은 개략치(±10%)이며, 필지별 분양 조건·가격은 상담 시 안내드립니다.";

    $all(".lotmap--front .lot").forEach(function (g) {
      var sel = g.getAttribute("data-fp") === String(state.front);
      g.classList.toggle("is-selected", sel);
      g.setAttribute("aria-pressed", sel ? "true" : "false");
    });
    $all(".fp-table tbody tr").forEach(function (tr) {
      tr.classList.toggle("is-selected", tr.getAttribute("data-fp") === String(state.front));
    });
  }

  function selectFront(n) {
    n = parseInt(n, 10);
    if (FRONT[n]) { state.front = n; renderFront(); }
  }

  $all(".lotmap--front .lot").forEach(function (g) {
    g.addEventListener("click", function () { selectFront(g.getAttribute("data-fp")); });
    g.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectFront(g.getAttribute("data-fp"));
      }
    });
  });
  $all(".fp-table tbody tr").forEach(function (tr) {
    tr.addEventListener("click", function () { selectFront(tr.getAttribute("data-fp")); });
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

  function typeSlides(t) {
    var slides = [{ key: "plan", src: t.plan, alt: t.planAlt, caption: t.planCaption, label: "평면도" }];
    t.photos.forEach(function (p, idx) {
      slides.push({ key: String(idx), src: p.src, alt: p.alt, caption: p.caption, label: "사진 " + (idx + 1) });
    });
    return slides;
  }

  function showSlide(t, slides, key) {
    var cur = slides.filter(function (x) { return x.key === key; })[0] || slides[0];
    var img = $("#modal-main");
    var cap = $("#modal-caption");
    if (img) { img.src = cur.src; img.alt = cur.alt; }
    if (cap) cap.textContent = cur.caption;
    $all(".modal-thumb", modalContent).forEach(function (b) {
      var on = b.getAttribute("data-slide") === cur.key;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  function openType(typeId, slideKey) {
    var t = TYPES[typeId];
    if (!t) return;
    var slides = typeSlides(t);
    var thumbs = slides.map(function (sl) {
      return '<button class="modal-thumb" type="button" data-slide="' + sl.key + '" aria-pressed="false">' +
        '<img src="' + sl.src + '" alt="">' +
        '<span>' + sl.label + '</span></button>';
    }).join("");
    openModal(
      '<p class="modal-eyebrow">' + t.num + ' · 주택 타입</p>' +
      '<h3 class="modal-title" id="modal-title">' + t.name + '</h3>' +
      '<p class="modal-meta">' + t.pyeong + " · " + t.size + '</p>' +
      '<div class="modal-media">' +
        '<img class="modal-img" id="modal-main" src="' + t.plan + '" alt="' + t.planAlt + '">' +
        '<div class="modal-switch" aria-label="평면도와 사진 전환">' + thumbs + '</div>' +
        '<p class="modal-caption" id="modal-caption"></p>' +
      '</div>' +
      '<div class="modal-body">' +
        "<p>" + t.desc + "</p>" +
        '<ul class="spec-list">' +
          "<li><span>평형</span>" + t.pyeong + "</li>" +
          "<li><span>구성</span>" + t.config + "</li>" +
          "<li><span>크기</span>" + t.size + "</li>" +
        "</ul>" +
        '<div class="price-line"><span>주택가</span><strong>상담 시 안내</strong></div>' +
        '<p class="small-note" style="margin-top:14px;">평면도·스펙은 제공 자료 기준이며, 옵션과 설치 조건에 따라 달라질 수 있습니다. 외관 사진은 주택 타입 외관을 참고한 AI 콘셉트 이미지(실제 시공 사진 아님)입니다. 대지에 지을 수 있는 용도·규모는 관계 법령과 인허가 기준에 따르며, 필지별 건축 가능 범위는 상담 시 안내합니다.</p>' +
        "</div>"
    );
    modalContent.setAttribute("data-type-cur", typeId);
    showSlide(t, slides, slideKey || "plan");
  }

  modalContent.addEventListener("click", function (e) {
    var btn = e.target.closest(".modal-thumb");
    if (!btn) return;
    var t = TYPES[modalContent.getAttribute("data-type-cur")];
    if (!t) return;
    showSlide(t, typeSlides(t), btn.getAttribute("data-slide"));
  });

  $all("[data-type]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openType(btn.getAttribute("data-type"), btn.getAttribute("data-slide"));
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

      var subject = "[양평 목왕리 전원주택단지] 문의" + (name !== "성함 미입력" ? " — " + name : "") + (lot !== "미정" ? " · " + lot : "");
      var lines = [
        "안녕하세요, 양평 목왕리 전원주택단지에 문의드립니다.",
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
  renderFront();
})();
