/* =========================================================
   김여진 — 포트폴리오
   header state · scroll spy · copy to clipboard · reveal
   ========================================================= */
(function () {
  "use strict";

  var doc = document;
  var header = doc.getElementById("siteHeader");
  var navLinks = Array.prototype.slice.call(doc.querySelectorAll(".site-nav a"));
  var sections = navLinks
    .map(function (a) { return doc.querySelector(a.getAttribute("href")); })
    .filter(Boolean);
  var toast = doc.getElementById("toast");
  var yearEl = doc.getElementById("year");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ── footer year ───────────────────────────────────── */
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ── header border on scroll ───────────────────────── */
  var onScroll = function () {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ── scroll spy ────────────────────────────────────── */
  var setActive = function (id) {
    navLinks.forEach(function (a) {
      var on = a.getAttribute("href") === "#" + id;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");

      // keep the active item visible in the scrollable mobile nav
      if (on && a.parentElement && a.parentElement.scrollWidth > a.parentElement.clientWidth) {
        var parent = a.parentElement;
        var target = a.offsetLeft - parent.clientWidth / 2 + a.offsetWidth / 2;
        if (!reduceMotion && typeof parent.scrollTo === "function") {
          parent.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
        }
      }
    });
  };

  if ("IntersectionObserver" in window && sections.length) {
    var visible = new Map();
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.intersectionRatio);
          else visible.delete(entry.target.id);
        });

        if (!visible.size) return;

        // pick the section closest to the top of the reading area
        var best = null;
        visible.forEach(function (_ratio, id) {
          var el = doc.getElementById(id);
          if (!el) return;
          var top = el.getBoundingClientRect().top;
          if (best === null || top < best.top) best = { id: id, top: top };
        });
        if (best) setActive(best.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.01, 0.5, 1] }
    );
    sections.forEach(function (el) { spy.observe(el); });
  }

  /* ── reveal on scroll ──────────────────────────────── */
  var revealEls = Array.prototype.slice.call(doc.querySelectorAll(".reveal"));
  if (!reduceMotion && "IntersectionObserver" in window) {
    var revealObs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          // stagger siblings a little
          var delay = Number(el.dataset.delay || 0);
          window.setTimeout(function () { el.classList.add("is-in"); }, delay);
          revealObs.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealEls.forEach(function (el) { revealObs.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ── 작업물 카테고리 탭 (위·아래 두 줄) ──────────────── */
  var worksTabs = doc.querySelector("#works .works-tabs");
  if (worksTabs) {
    // the same three categories sit above the panels and again just above the Instagram card
    var strips = Array.prototype.slice.call(doc.querySelectorAll("#works .works-tabs"));
    var tabsOf = function (strip) {
      return Array.prototype.slice.call(strip.querySelectorAll("[role='tab']"));
    };
    var panels = tabsOf(worksTabs).map(function (tab) {
      return doc.getElementById(tab.getAttribute("aria-controls"));
    });
    // every button points at its panel, so both strips share one index space
    var indexOfTab = function (tab) {
      return panels.indexOf(doc.getElementById(tab.getAttribute("aria-controls")));
    };
    var tabFor = function (strip, index) {
      return (
        tabsOf(strip).filter(function (tab) { return indexOfTab(tab) === index; })[0] || null
      );
    };

    // cards inside a panel that was hidden never met the observer, so show them on entry
    var revealPanel = function (panel) {
      if (!panel) return;
      var fresh = Array.prototype.slice.call(panel.querySelectorAll(".reveal:not(.is-in)"));
      fresh.forEach(function (el, i) {
        if (reduceMotion) { el.classList.add("is-in"); return; }
        window.setTimeout(function () { el.classList.add("is-in"); }, Math.min(i * 55, 330));
      });
    };

    // keep the active button visible when a strip scrolls sideways on a phone
    var centerTab = function (tab) {
      var strip = tab.parentElement;
      if (!strip || strip.scrollWidth <= strip.clientWidth) return;
      if (typeof strip.scrollTo !== "function") return;
      var left = tab.offsetLeft - strip.clientWidth / 2 + tab.offsetWidth / 2;
      strip.scrollTo({ left: Math.max(0, left), behavior: reduceMotion ? "auto" : "smooth" });
    };

    var activateTab = function (index, options) {
      options = options || {};
      var chosen = index >= 0 && index < panels.length ? index : 0;

      strips.forEach(function (strip) {
        var active = tabFor(strip, chosen);
        tabsOf(strip).forEach(function (tab) {
          var on = tab === active;
          tab.setAttribute("aria-selected", on ? "true" : "false");
          tab.tabIndex = on ? 0 : -1;
        });
        if (active) centerTab(active);
      });

      panels.forEach(function (panel, i) {
        if (!panel) return;
        var on = i === chosen;
        panel.hidden = !on;
        panel.classList.remove("is-active");
        if (on) {
          void panel.offsetWidth; // restart the fade on every entry
          panel.classList.add("is-active");
        }
      });

      if (options.focus && options.focusStrip) {
        var toFocus = tabFor(options.focusStrip, chosen);
        if (toFocus) toFocus.focus();
      }
      if (options.reveal) revealPanel(panels[chosen]);
    };

    // hidden panels stay in the markup so the no-script page still lists every group
    strips.forEach(function (strip) { strip.classList.add("is-ready"); });

    var hashId = String(location.hash || "").replace(/^#/, "");
    var startIndex = 0;
    panels.forEach(function (panel, i) {
      if (panel && panel.id === hashId) startIndex = i;
    });
    activateTab(startIndex, {});

    // a category deep link (#works-video …) was scrolled to while the panel was still hidden,
    // so place the tab strip just under the sticky header
    if (startIndex > 0 && panels[startIndex]) {
      var headEl = doc.getElementById("siteHeader");
      var placeSection = function () {
        var headH = headEl ? headEl.offsetHeight : 64;
        var stripTop = worksTabs.getBoundingClientRect().top + window.pageYOffset - headH - 24;
        window.scrollTo(0, Math.max(0, stripTop));
      };
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(placeSection);
      });
    }

    // the lower strip sits at the end of a long list, so switching from it scrolls back
    // to the first card of the chosen group instead of leaving the reader at the bottom
    var scrollToStrip = function (focusTab) {
      var headH = header ? header.offsetHeight : 64;
      var top = worksTabs.getBoundingClientRect().top + window.pageYOffset - headH - 20;
      top = Math.max(0, top);
      try {
        window.scrollTo({ top: top, behavior: reduceMotion ? "auto" : "smooth" });
      } catch (err) {
        window.scrollTo(0, top);
      }
      if (!focusTab) return;
      try {
        focusTab.focus({ preventScroll: true });
      } catch (err) {
        focusTab.focus();
      }
    };

    strips.forEach(function (strip, stripIndex) {
      var stripTabs = tabsOf(strip);
      var fromBottom = stripIndex > 0;

      stripTabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
          activateTab(indexOfTab(tab), { reveal: true });
          if (fromBottom) scrollToStrip();
        });
      });

      strip.addEventListener("keydown", function (event) {
        var current = stripTabs.indexOf(event.target);
        if (current < 0) return;
        var next = -1;
        if (event.key === "ArrowRight" || event.key === "ArrowDown") {
          next = (current + 1) % stripTabs.length;
        } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
          next = (current - 1 + stripTabs.length) % stripTabs.length;
        } else if (event.key === "Home") {
          next = 0;
        } else if (event.key === "End") {
          next = stripTabs.length - 1;
        }
        if (next < 0) return;
        event.preventDefault();
        if (fromBottom) {
          // move focus up with the page so the reader lands on the strip they can see
          activateTab(indexOfTab(stripTabs[next]), { reveal: true });
          scrollToStrip(tabFor(worksTabs, indexOfTab(stripTabs[next])));
        } else {
          activateTab(indexOfTab(stripTabs[next]), { focus: true, focusStrip: strip, reveal: true });
        }
      });
    });

    // #works-film / #works-video / #works-photo can be linked directly
    window.addEventListener("hashchange", function () {
      var id = String(location.hash || "").replace(/^#/, "");
      var found = -1;
      panels.forEach(function (panel, i) {
        if (panel && panel.id === id) found = i;
      });
      if (found >= 0) activateTab(found, { reveal: true });
    });
  }

  /* ── toast ─────────────────────────────────────────── */
  var toastTimer = null;
  var showToast = function (message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2200);
  };

  /* ── Korean object particle for the toast ───────────── */
  var withObjectParticle = function (word) {
    var code = word.charCodeAt(word.length - 1);
    if (code < 0xac00 || code > 0xd7a3) return word + "를";
    return word + ((code - 0xac00) % 28 === 0 ? "를" : "을");
  };

  /* ── copy to clipboard (with fallback for file://) ─── */
  var legacyCopy = function (text) {
    var area = doc.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-1000px";
    area.style.opacity = "0";
    doc.body.appendChild(area);
    area.select();
    area.setSelectionRange(0, area.value.length);
    var ok = false;
    try { ok = doc.execCommand("copy"); } catch (e) { ok = false; }
    doc.body.removeChild(area);
    return ok;
  };

  var copyText = function (text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () {
        if (legacyCopy(text)) return Promise.resolve();
        return Promise.reject(new Error("copy failed"));
      });
    }
    return legacyCopy(text) ? Promise.resolve() : Promise.reject(new Error("copy failed"));
  };

  doc.addEventListener("click", function (event) {
    var btn = event.target.closest ? event.target.closest("[data-copy]") : null;
    if (!btn) return;
    event.preventDefault();

    var value = btn.getAttribute("data-copy");
    var label = btn.getAttribute("data-label") || "내용";
    var original = btn.textContent;

    copyText(value).then(
      function () {
        showToast(withObjectParticle(label) + " 복사했습니다");
        btn.classList.add("is-done");
        btn.textContent = "복사됨";
        window.setTimeout(function () {
          btn.classList.remove("is-done");
          btn.textContent = original;
        }, 1600);
      },
      function () {
        showToast("복사가 되지 않았습니다. 길게 눌러 직접 복사해 주세요.");
      }
    );
  });

  /* ── 작업물 갤러리 (라이트박스) ─────────────────────── */
  var galleries = {
    seosaimdang: {
      label: "서사임당 라이브 커머스",
      sub: "2026.08 — 현재 · 라이브 커머스 · 쇼츠 · 스틸 4장",
      items: [
        {
          src: "assets/works/seosaimdang-4.jpg",
          alt: "서사임당 라이브 커머스 현장 — 크리스마스 트리와 Team Brains 로고 아래 테이블에 우리아이 한글·영어 전집을 펼쳐 두고 방송을 진행하는 호스트",
          caption: ""
        },
        {
          src: "assets/works/seosaimdang-2.jpg",
          alt: "서사임당 라이브 커머스 현장 — TeamBrains 로고 아래 테이블에 영어 전집을 펼쳐 두고 방송을 진행하는 호스트",
          caption: ""
        },
        {
          src: "assets/works/seosaimdang-1.jpg",
          alt: "서사임당 라이브 커머스 쇼츠 촬영 — 밥 위에 올린 노른자를 칼로 가르는 클로즈업",
          caption: ""
        },
        {
          src: "assets/works/seosaimdang-3.jpg",
          alt: "서사임당 라이브 스튜디오 — 대형 소프트박스 조명과 삼각대에 올린 카메라, 멀티캠 세팅",
          caption: ""
        }
      ]
    },
    heeyoung: {
      label: "희영 인터뷰 토크 콘텐츠",
      sub: "2026.08 · 유튜브 토크콘텐츠 · 스틸 2장",
      items: [
        {
          src: "assets/works/heeyoung-talk-3.jpg?v=20261202j",
          alt: "희영 인터뷰 토크 콘텐츠 스틸 — 소파에 나란히 앉은 세 사람이 카메라를 보며 손을 흔드는 와이드 컷",
          caption: ""
        },
        {
          src: "assets/works/heeyoung-talk-4.jpg?v=20261202j",
          alt: "희영 인터뷰 토크 콘텐츠 스틸 — 회색 슬리브리스 차림의 희영이 옆을 바라보며 이야기하는 미디엄 컷",
          caption: ""
        }
      ]
    },
    ddol: {
      label: "김똘똘 BL 드라마 제작 비하인드",
      sub: "2026.08 · BL 드라마 메이킹필름 · 스틸 3장",
      items: [
        {
          src: "assets/works/ddol-bts-1.jpg?v=20261202j",
          alt: "김똘똘 BL 드라마 제작 비하인드 스틸 — 헬스장에서 운동하는 배우 곁에서 감독이 자세를 살펴보는 모습",
          caption: ""
        },
        {
          src: "assets/works/ddol-bts-2.jpg?v=20261202j",
          alt: "김똘똘 BL 드라마 제작 비하인드 스틸 — 소파에 마주 앉아 손을 잡고 눈을 맞추는 두 배우",
          caption: ""
        },
        {
          src: "assets/works/ddol-bts-3.jpg?v=20261202j",
          alt: "김똘똘 BL 드라마 제작 비하인드 스틸 — 리허설 중 한 배우가 다른 배우의 팔에 기대는 모습",
          caption: ""
        }
      ]
    },
    sweetheart: {
      label: "스윗하트서비스 팬미팅",
      sub: "2025.08 · 미니팬미팅 · 스틸 3장",
      items: [
        {
          src: "assets/works/sweetheart-fanmeeting-1.jpg",
          alt: "스윗하트서비스 미니팬미팅 현장 — 무대 위에서 마이크를 든 네 배우가 나란히 서서 웃고 있는 모습",
          caption: ""
        },
        {
          src: "assets/works/sweetheart-fanmeeting-2.jpg",
          alt: "스윗하트서비스 미니팬미팅 현장 — 진행자의 진행 아래 무대에서 팔씨름 게임을 벌이는 배우들",
          caption: ""
        },
        {
          src: "assets/works/sweetheart-fanmeeting-3.jpg",
          alt: "스윗하트서비스 미니팬미팅 현장 — 스크린과 배너가 걸린 무대를 걸어가는 배우들과 객식",
          caption: ""
        }
      ]
    },
    reckoff: {
      label: "《렉오프키스온》",
      sub: "2026.08 · 스틸 3장",
      items: [
        {
          src: "assets/works/reckoff-still-2.jpg",
          alt: "《렉오프키스온》 스틸 — 조명을 받은 인물의 옆얼굴, 뒤로 스튜디오 모니터",
          caption: ""
        },
        {
          src: "assets/works/reckoff-still-1.jpg",
          alt: "《렉오프키스온》 스틸 — 유리 부스 안에서 마주 선 두 사람, 한 사람은 종이컵을, 한 사람은 대본과 헤드폰을 들고 있다",
          caption: ""
        },
        {
          src: "assets/works/reckoff-still-3.jpg",
          alt: "《렉오프키스온》 스틸 — 컨트롤룸에서 의자에 앉은 사람에게 다가가 허리를 굽힌 사람",
          caption: ""
        }
      ]
    },
    joyful: {
      label: "《즐거운 나의》",
      sub: "2026.07 · 단편영화 · 스틸 5장",
      items: [
        {
          src: "assets/works/joyful-mine-3.jpg",
          alt: "《즐거운 나의》 스틸 — 새벽빛이 내려앉은 갯벌길에 홀로 서 있는 인물",
          caption: ""
        },
        {
          src: "assets/works/joyful-mine-2.jpg",
          alt: "《즐거운 나의》 스틸 — 따뜻한 빛이 드는 나무 창호 옆에서 옆얼굴을 보이는 인물",
          caption: ""
        },
        {
          src: "assets/works/joyful-mine-1.jpg",
          alt: "《즐거운 나의》 스틸 — 차 안에서 창밖의 물빛을 바라보는 인물",
          caption: ""
        },
        {
          src: "assets/works/joyful-mine-4.jpg",
          alt: "《즐거운 나의》 스틸 — 어두운 방 안에서 낮게 몸을 숙인 인물",
          caption: ""
        },
        {
          src: "assets/works/joyful-mine-5.jpg",
          alt: "《즐거운 나의》 스틸 — 새벽 물가 도로를 달리는 인물",
          caption: ""
        }
      ]
    },
    bellman: {
      label: "벨망×아이키 팝업&팬밋업 현장 스케치",
      sub: "2026.05 · 모녀 향 체험 팝업 & 팬밋업 · 스틸 4장",
      items: [
        {
          src: "assets/works/bellman-aiki-1.jpg",
          alt: "벨망×아이키 팝업&팬밋업 현장 — 성수동 팝업 공간에서 마이크를 든 두 사람",
          caption: ""
        },
        {
          src: "assets/works/bellman-aiki-2.jpg",
          alt: "벨망×아이키 팬밋업 현장 — 얼굴을 맞대고 엄지와 손가락 하트를 만든 두 사람",
          caption: ""
        },
        {
          src: "assets/works/bellman-aiki-3.jpg",
          alt: "벨망×아이키 팝업 현장 — 병에 담긴 향을 나란히 맡아보는 두 사람",
          caption: ""
        },
        {
          src: "assets/works/bellman-aiki-4.jpg",
          alt: "벨망×아이키 팬밋업 현장 — 향 조합대 앞에서 사인을 하는 모습을 뒤에서 담은 컷",
          caption: ""
        }
      ]
    },
    lovebattle: {
      label: "《러브앤드배틀》",
      sub: "2026.02 · 스틸 · 포스터 3장",
      items: [
        {
          src: "assets/works/lovebattle-still-2.jpg",
          alt: "《러브앤드배틀》 스틸 — 밤거리에서 셀피를 찍는 두 사람",
          caption: ""
        },
        {
          src: "assets/works/lovebattle-still-1.jpg",
          alt: "《러브앤드배틀》 스틸 — 문가에서 마주 본 두 사람",
          caption: ""
        },
        {
          src: "assets/works/lovebattle-poster.jpg",
          alt: "《러브앤드배틀》 포스터 — 러브앤드배틀 LOVE AND BATTLE 타이틀과 출연자 다섯 명",
          caption: ""
        }
      ]
    },
    haema: {
      label: "《해마》",
      sub: "스틸 · 포스터 3장",
      items: [
        {
          src: "assets/works/haema-still-2.jpg",
          alt: "《해마》 스틸 — 푸른 조명 아래 랜턴이 켜진 옥상에 앉아 있는 교복 차림의 인물",
          caption: ""
        },
        {
          src: "assets/works/haema-still-1.jpg",
          alt: "《해마》 스틸 — 밤 골목에 서 있는 교복 차림의 인물",
          caption: ""
        },
        {
          src: "assets/works/haema-poster.jpg",
          alt: "《해마》 포스터 — 벽돌담 앞을 걷는 두 인물과 해마 Hippocampus 타이틀",
          caption: ""
        }
      ]
    },
    ourname: {
      label: "《우리의 이름》",
      sub: "스틸 2장 · 포스터",
      items: [
        {
          src: "assets/works/our-name-still-2.jpg",
          alt: "《우리의 이름》 스틸 — 노을을 배경으로 마주 보고 서 있는 두 인물",
          caption: ""
        },
        {
          src: "assets/works/our-name-still-1.jpg",
          alt: "《우리의 이름》 스틸 — 바닷가에서 갈매기를 가리키는 학생들",
          caption: ""
        },
        {
          src: "assets/works/our-name-poster.jpg",
          alt: "《우리의 이름》 포스터 — 교실에서 손을 든 학생들과 필름 라벨 위의 타이틀",
          caption: ""
        }
      ]
    },
    docu: {
      label: "고려인 청소년 다큐",
      sub: "2025 · 안산 YWCA 고려인 청소년 프로젝트 · 스틸 3장",
      items: [
        {
          src: "assets/works/docu-still-2.jpg",
          alt: "고려인 청소년 다큐멘터리 스틸 — 실내 공간을 나란히 걸어가는 청소년들의 뒷모습",
          caption: ""
        },
        {
          src: "assets/works/docu-still-1.jpg",
          alt: "고려인 청소년 다큐멘터리 스틸 — 'Y-틴 고려인 청소년 함께 하는 활동' 글자가 붙은 화이트보드",
          caption: ""
        },
        {
          src: "assets/works/docu-still-3.jpg",
          alt: "고려인 청소년 다큐멘터리 스틸 — 파란 하늘을 배경으로 뻗은 은행나무 가지와 잎",
          caption: ""
        }
      ]
    },
    profile: {
      label: "김여진 · Kim Yeojin",
      sub: "비디오그래피 · 포토",
      items: [
        {
          src: "assets/profile-yeojin.jpg",
          alt: "카메라 리그를 조작하며 촬영하는 김여진의 흑백 현장 사진",
          caption: ""
        }
      ]
    },
    studio: {
      label: "스튜디오 포토",
      sub: "2026.10 · 인물 화보 3장",
      items: [
        {
          src: "assets/works/studio-photo-3.jpg",
          alt: "스튜디오 인물 화보 — 정면을 바라보며 서 있는 전신",
          caption: ""
        },
        {
          src: "assets/works/studio-photo-2.jpg",
          alt: "스튜디오 인물 화보 — 의자에 기대어 정면을 바라보는 인물",
          caption: ""
        },
        {
          src: "assets/works/studio-photo-1.jpg",
          alt: "스튜디오 인물 화보 — 옆으로 기울인 상반신",
          caption: ""
        }
      ]
    },
    nature: {
      label: "동물 및 풍경",
      sub: "2026.10 · 동물 · 풍경 3장",
      items: [
        {
          src: "assets/works/nature-animal-1.jpg",
          alt: "어두운 수조 속에서 헤엄치는 흰동가리 — 주황색 몸에 흰 줄무늬",
          caption: ""
        },
        {
          src: "assets/works/nature-animal-2.jpg",
          alt: "가지에 달린 붉은 단풍잎과 뒤로 번지는 가을 나뭇가지 보케",
          caption: ""
        },
        {
          src: "assets/works/nature-animal-3.jpg",
          alt: "수조 안을 가득 채운 주황빛 물고기 떼",
          caption: ""
        }
      ]
    },
    snap: {
      label: "외부 스냅 포토",
      sub: "2026.08 · 야외 스냅 3장",
      items: [
        {
          src: "assets/works/snap-photo-1.jpg",
          alt: "야외 스냅 — 물보라가 흩날리는 물가에서 활짝 웃는 인물",
          caption: ""
        },
        {
          src: "assets/works/snap-photo-3.jpg",
          alt: "야외 스냅 — 비 온 뒤 물가에서 바람에 머리카락이 날리는 인물",
          caption: ""
        },
        {
          src: "assets/works/snap-photo-2.jpg",
          alt: "야외 스냅 — 비에 젖은 야외 계단에 앉아 있는 인물을 위에서 내려다본 구도",
          caption: ""
        }
      ]
    }
  };

  var lb = doc.getElementById("workLightbox");

  if (lb) {
    var lbImg = lb.querySelector("[data-lb-img]");
    var lbCaption = lb.querySelector("[data-lb-caption]");
    var lbTitle = lb.querySelector("[data-lb-title]");
    var lbSub = lb.querySelector("[data-lb-sub]");
    var lbCount = lb.querySelector("[data-lb-count]");
    var lbPrev = lb.querySelector("[data-lb-prev]");
    var lbNext = lb.querySelector("[data-lb-next]");
    var lbClose = lb.querySelector("[data-lb-close]");
    var active = null;
    var index = 0;
    var opener = null;

    var render = function () {
      if (!active) return;
      var item = active.items[index];
      lbImg.src = item.src;
      lbImg.alt = item.alt;
      lbCaption.textContent = item.caption || "";
      lbCount.textContent = index + 1 + " / " + active.items.length;
      if (lbTitle) lbTitle.textContent = active.label;
      if (lbSub) lbSub.textContent = active.sub;
      lb.classList.toggle("is-single", active.items.length < 2);
    };

    var openGallery = function (key, trigger) {
      var gallery = galleries[key];
      if (!gallery) return;
      active = gallery;
      index = 0;
      opener = trigger || doc.activeElement;
      render();
      lb.hidden = false;
      doc.documentElement.classList.add("no-scroll");
      gallery.items.forEach(function (item) {
        var pre = new Image();
        pre.src = item.src;
      });
      window.setTimeout(function () {
        if (lbClose) lbClose.focus();
      }, 30);
    };

    var closeGallery = function () {
      if (lb.hidden) return;
      lb.hidden = true;
      doc.documentElement.classList.remove("no-scroll");
      active = null;
      if (opener && typeof opener.focus === "function") opener.focus();
    };

    var step = function (delta) {
      if (!active || active.items.length < 2) return;
      var total = active.items.length;
      index = (index + delta + total) % total;
      render();
    };

    doc.addEventListener("click", function (event) {
      var trigger = event.target.closest ? event.target.closest("[data-gallery]") : null;
      if (!trigger) return;
      // a link or copy button inside the card keeps its own action
      if (event.target.closest("a, [data-copy]")) return;
      // drag-selecting text inside a card should not pop the gallery open
      var selection = doc.getSelection ? String(doc.getSelection()).trim() : "";
      if (trigger.tagName !== "BUTTON" && selection.length > 0) return;
      event.preventDefault();
      openGallery(trigger.getAttribute("data-gallery"), trigger);
    });

    lb.addEventListener("click", function (event) {
      if (event.target === lb) return closeGallery();
      if (event.target.closest("[data-lb-close]")) return closeGallery();
      if (event.target.closest("[data-lb-prev]")) return step(-1);
      if (event.target.closest("[data-lb-next]")) return step(1);
    });

    doc.addEventListener("keydown", function (event) {
      if (lb.hidden) return;
      var key = event.key;
      if (key === "Escape") {
        event.preventDefault();
        return closeGallery();
      }
      if (key === "ArrowLeft") {
        event.preventDefault();
        return step(-1);
      }
      if (key === "ArrowRight") {
        event.preventDefault();
        return step(1);
      }
      if (key !== "Tab") return;

      // keep focus inside the dialog while it is open
      var focusables = Array.prototype.slice
        .call(lb.querySelectorAll("button, [href], [tabindex]:not([tabindex='-1'])"))
        .filter(function (el) { return el.offsetParent !== null; });
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (event.shiftKey && doc.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && doc.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    // swipe on touch devices
    var touchX = null;
    lb.addEventListener("touchstart", function (event) {
      touchX = event.changedTouches[0].clientX;
    }, { passive: true });
    lb.addEventListener("touchend", function (event) {
      if (touchX === null) return;
      var dx = event.changedTouches[0].clientX - touchX;
      touchX = null;
      if (Math.abs(dx) < 46) return;
      step(dx < 0 ? 1 : -1);
    }, { passive: true });

  }

  /* ── smooth anchor scroll (fallback for older engines) ─ */
  if (!("scrollBehavior" in doc.documentElement.style)) {
    doc.addEventListener("click", function (event) {
      var link = event.target.closest ? event.target.closest('a[href^="#"]') : null;
      if (!link) return;
      var id = link.getAttribute("href");
      if (id === "#" || id.length < 2) return;
      var target = doc.querySelector(id);
      if (!target) return;
      event.preventDefault();
      var top = target.getBoundingClientRect().top + window.pageYOffset - 76;
      window.scrollTo(0, top);
    });
  }
})();
