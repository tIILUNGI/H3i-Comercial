/* ==========================================================================
   H3i Comercial, Lda
   Interações do site. Sem dependências.
   ========================================================================== */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var $ = function (selector, scope) { return (scope || document).querySelector(selector); };
  var $$ = function (selector, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(selector)); };
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------ Ano no rodapé -------------------------- */
  $$("[data-year]").forEach(function (el) { el.textContent = String(new Date().getFullYear()); });

  /* ------------------------------ Menu móvel ----------------------------- */
  (function initMobileNav() {
    var toggle = $(".nav-toggle");
    var menu = $("#mobileMenu");
    if (!toggle || !menu) return;

    function setMenu(open, restoreFocus) {
      menu.classList.toggle("is-open", open);
      menu.inert = !open;
      toggle.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
      document.body.classList.toggle("nav-open", open);
      if (open) {
        window.setTimeout(function () {
          var first = $("a, button", menu);
          if (first) first.focus({ preventScroll: true });
        }, 90);
      } else if (restoreFocus) {
        toggle.focus({ preventScroll: true });
      }
    }

    setMenu(false, false);
    menu.inert = true;

    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true", true);
    });

    $$("a", menu).forEach(function (link) {
      link.addEventListener("click", function () { setMenu(false, false); });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menu.classList.contains("is-open")) {
        setMenu(false, true);
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 1240 && menu.classList.contains("is-open")) {
        setMenu(false, false);
      }
    });
  })();

  /* ------------------------------ Carrossel do hero ---------------------- */
  (function initHeroCarousel() {
    var slider = $(".hero-slider");
    if (!slider) return;

    var shell = slider.closest(".hero");
    var track = $("[data-hero-track]", slider) || $(".hero-track", slider);
    var slides = $$(".hero-slide", slider);
    if (!slides.length || !track) return;

    var currentEl = $("[data-hero-current]");
    var progressEl = $("[data-hero-progress]");
    var pauseBtn = $("[data-hero-pause]");
    var prevBtn = $("[data-hero-prev]");
    var nextBtn = $("[data-hero-next]");
    var dots = $$("[data-hero-dot]");
    var DURATION = 7600;

    var current = 0;
    var elapsed = 0;
    var playing = !reduceMotion;
    var rafId = 0;
    var lastTs = 0;

    function pad(num) { return String(num).padStart(2, "0"); }

    function applyShellState() {
      if (!shell) return;
      shell.classList.toggle("is-paused", !playing);
    }

    function setProgress(fraction) {
      if (progressEl) progressEl.style.transform = "scaleX(" + fraction + ")";
    }

    function show(index) {
      current = (index + slides.length) % slides.length;

      slides.forEach(function (slide, i) {
        var active = i === current;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", String(!active));
        slide.inert = !active;
      });

      dots.forEach(function (dot, i) {
        var active = i === current;
        dot.classList.toggle("is-active", active);
        if (active) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });

      track.style.transform = "translate3d(-" + (current * 100) + "%, 0, 0)";
      if (currentEl) currentEl.textContent = pad(current + 1);
      elapsed = 0;
      setProgress(0);
    }

    function syncPauseButton() {
      if (!pauseBtn) return;
      var label = playing ? "Pausar troca automática" : "Retomar troca automática";
      pauseBtn.classList.toggle("is-paused", !playing);
      pauseBtn.setAttribute("aria-pressed", String(playing));
      pauseBtn.setAttribute("aria-label", label);
      pauseBtn.setAttribute("title", label);
      applyShellState();
    }

    function loop(ts) {
      rafId = 0;
      if (!playing) return;
      if (!lastTs) lastTs = ts;
      var dt = Math.min(Math.max(ts - lastTs, 0), 100);
      lastTs = ts;

      if (!document.hidden) {
        elapsed += dt;
        if (elapsed >= DURATION) {
          show(current + 1);
        } else {
          setProgress(Math.min(elapsed / DURATION, 1));
        }
      }
      rafId = window.requestAnimationFrame(loop);
    }

    function startLoop() {
      if (rafId || !playing) return;
      lastTs = 0;
      rafId = window.requestAnimationFrame(loop);
    }

    function stopLoop() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    if (prevBtn) prevBtn.addEventListener("click", function () { show(current - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { show(current + 1); });

    dots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        var index = parseInt(dot.getAttribute("data-hero-dot"), 10);
        if (!isNaN(index)) show(index);
      });
    });

    if (pauseBtn) {
      pauseBtn.addEventListener("click", function () {
        playing = !playing;
        syncPauseButton();
        if (playing) startLoop();
        else stopLoop();
      });
    }

    if (shell) {
      shell.addEventListener("keydown", function (event) {
        if (event.key === "ArrowLeft") { event.preventDefault(); show(current - 1); }
        if (event.key === "ArrowRight") { event.preventDefault(); show(current + 1); }
      });
    }

    document.addEventListener("visibilitychange", function () {
      lastTs = 0;
      applyShellState();
    });

    /* Gesto de deslizar em ecrãs táteis */
    var touchX = null;
    var touchY = null;
    slider.addEventListener("touchstart", function (event) {
      if (event.touches.length !== 1) return;
      touchX = event.touches[0].clientX;
      touchY = event.touches[0].clientY;
    }, { passive: true });
    slider.addEventListener("touchend", function (event) {
      if (touchX === null) return;
      var dx = event.changedTouches[0].clientX - touchX;
      var dy = event.changedTouches[0].clientY - touchY;
      if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        show(current + (dx < 0 ? 1 : -1));
      }
      touchX = null;
      touchY = null;
    }, { passive: true });

    show(0);
    syncPauseButton();
    if (playing) startLoop();
  })();

  /* ------------------------------ Botão flutuante do WhatsApp ------------- */
  (function initWhatsAppFloat() {
    var float = $(".wa-float");
    if (!float) return;

    var isHome = document.body.classList.contains("page-home");
    var ticking = false;

    function update() {
      var threshold = isHome ? Math.max(window.innerHeight * 0.72, 520) : 360;
      float.classList.toggle("is-visible", window.scrollY > threshold);
      ticking = false;
    }

    window.addEventListener("scroll", function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }, { passive: true });
    window.addEventListener("resize", update);
    update();
  })();

  /* ------------------------------ Revelação ao scroll -------------------- */
  (function initReveal() {
    var items = $$(".reveal");
    if (!items.length) return;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }

    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        obs.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -7% 0px", threshold: 0.06 });

    items.forEach(function (el) { observer.observe(el); });
  })();

  /* ------------------------------ Filtro da frota ------------------------ */
  var fleetRoot = $("[data-fleet]");

  (function initFleetFilter() {
    if (!fleetRoot) return;

    var chips = $$(".filter-chip", fleetRoot);
    var cards = $$(".fleet-card", fleetRoot);
    var countEl = $("[data-fleet-count]", fleetRoot);
    var emptyEl = $("[data-fleet-empty]", fleetRoot);

    function matches(card, filter) {
      if (filter === "all") return true;
      return (card.dataset.category || "").split(/\s+/).indexOf(filter) !== -1;
    }

    function applyFilter(filter, animate) {
      var visible = 0;
      chips.forEach(function (chip) {
        var active = chip.dataset.filter === filter;
        chip.classList.toggle("is-active", active);
        chip.setAttribute("aria-pressed", String(active));
      });

      cards.forEach(function (card) {
        var show = matches(card, filter);
        card.hidden = !show;
        card.classList.remove("is-entering");
        if (show) {
          visible += 1;
          card.classList.add("is-in");
          if (animate) {
            void card.offsetWidth;
            card.classList.add("is-entering");
          }
        }
      });

      if (countEl) {
        countEl.textContent = "A mostrar " + visible + " de " + cards.length + " viaturas";
      }
      if (emptyEl) emptyEl.hidden = visible !== 0;
    }

    chips.forEach(function (chip) {
      var filter = chip.dataset.filter || "all";
      var count = chip.querySelector("[data-filter-count]");
      if (count) {
        count.textContent = String(cards.filter(function (card) { return matches(card, filter); }).length);
      }
      chip.addEventListener("click", function () { applyFilter(filter, true); });
    });

    applyFilter("all", false);
  })();

  /* ------------------------------ Galeria ampliada ----------------------- */
  (function initLightbox() {
    var dialog = $("#lightbox");
    if (!dialog) return;

    var img = $("#lbImg", dialog);
    var cat = $("#lbCat", dialog);
    var title = $("#lbTitle", dialog);
    var desc = $("#lbDesc", dialog);
    var tags = $("#lbTags", dialog);
    var count = $("#lbCount", dialog);
    var prev = $("#lbPrev", dialog);
    var next = $("#lbNext", dialog);
    var closeBtn = $("#lbClose", dialog);

    var list = [];
    var index = 0;
    var lastTrigger = null;

    function visibleCards() {
      return $$(".fleet-card", fleetRoot || document).filter(function (card) { return !card.hidden; });
    }

    function pad(num) { return String(num).padStart(2, "0"); }

    function render() {
      var card = list[index];
      if (!card) return;
      var data = card.dataset;

      img.src = data.src || "";
      img.alt = data.alt || data.title || "";
      cat.textContent = data.catLabel || "";
      title.textContent = data.title || "";
      desc.textContent = data.desc || "";
      count.textContent = pad(index + 1) + " / " + pad(list.length);

      tags.innerHTML = "";
      (data.tags || "").split(",").forEach(function (tag) {
        var clean = tag.trim();
        if (!clean) return;
        var span = document.createElement("span");
        span.textContent = clean;
        tags.appendChild(span);
      });

      var single = list.length < 2;
      prev.hidden = single;
      next.hidden = single;
    }

    function move(direction) {
      if (list.length < 2) return;
      index = (index + direction + list.length) % list.length;
      render();
    }

    function open(card, trigger) {
      list = visibleCards();
      index = list.indexOf(card);
      if (index < 0) { list = [card]; index = 0; }
      lastTrigger = trigger || null;
      render();
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
      document.body.classList.add("lightbox-open");
    }

    function close() {
      if (typeof dialog.close === "function" && dialog.open) {
        dialog.close();
      } else {
        dialog.removeAttribute("open");
        document.body.classList.remove("lightbox-open");
        if (lastTrigger) lastTrigger.focus();
      }
    }

    $$("[data-lightbox]").forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        open(trigger.closest(".fleet-card"), trigger);
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", close);
    if (prev) prev.addEventListener("click", function () { move(-1); });
    if (next) next.addEventListener("click", function () { move(1); });

    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) close();
    });

    dialog.addEventListener("close", function () {
      document.body.classList.remove("lightbox-open");
      if (lastTrigger) lastTrigger.focus({ preventScroll: true });
    });

    dialog.addEventListener("keydown", function (event) {
      if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
      if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
    });
  })();

  /* ------------------------------ Arquivo de fotos ----------------------- */
  (function initPhotoGallery() {
    var root = $("[data-gallery]");
    var dialog = $("#viewer");
    if (!root || !dialog) return;

    var cards = $$("[data-photo-card]", root);
    var chips = $$("[data-gallery-filter]", root);
    var search = $("#gallerySearch", root);
    var countEl = $("[data-gallery-count]", root);
    var emptyEl = $("[data-gallery-empty]", root);
    var resetBtn = $("[data-gallery-reset]", root);
    var visible = cards.slice();
    var filter = "all";
    var query = "";

    function norm(value) {
      var text = String(value || "");
      if (typeof text.normalize === "function") text = text.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      return text.toLowerCase().replace(/\s+/g, " ").trim();
    }

    function matchesCat(card, key) {
      if (key === "all") return true;
      return (card.dataset.cat || "").split(/\s+/).indexOf(key) !== -1;
    }

    function applyFilters() {
      visible = [];
      cards.forEach(function (card) {
        var show = matchesCat(card, filter) && (!query || (card.dataset.search || "").indexOf(query) !== -1);
        card.hidden = !show;
        if (show) visible.push(card);
      });

      chips.forEach(function (chip) {
        var active = (chip.dataset.galleryFilter || "all") === filter;
        chip.classList.toggle("is-active", active);
        chip.setAttribute("aria-pressed", String(active));
      });

      if (countEl) {
        if (!visible.length) countEl.textContent = "0 de " + cards.length + " fotografias";
        else if (filter === "all" && !query) countEl.textContent = cards.length + " fotografias disponíveis";
        else countEl.textContent = "A mostrar " + visible.length + " de " + cards.length + " fotografias";
      }
      if (emptyEl) emptyEl.hidden = visible.length !== 0;
    }

    chips.forEach(function (chip) {
      var key = chip.dataset.galleryFilter || "all";
      var badge = $("[data-filter-count]", chip);
      if (badge) badge.textContent = String(cards.filter(function (card) { return matchesCat(card, key); }).length);
      chip.addEventListener("click", function () {
        filter = key;
        applyFilters();
      });
    });

    if (search) {
      search.addEventListener("input", function () {
        query = norm(search.value);
        applyFilters();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        filter = "all";
        query = "";
        if (search) search.value = "";
        applyFilters();
        if (search) search.focus({ preventScroll: true });
      });
    }

    applyFilters();

    /* Visualizador com zoom, arrastar e navegação */
    var img = $("#viewerImg", dialog);
    var cat = $("#viewerCat", dialog);
    var title = $("#viewerTitle", dialog);
    var desc = $("#viewerDesc", dialog);
    var tagsEl = $("#viewerTags", dialog);
    var counter = $("#viewerCount", dialog);
    var prevBtn = $("#viewerPrev", dialog);
    var nextBtn = $("#viewerNext", dialog);
    var closeBtn = $("#viewerClose", dialog);
    var zoomInBtn = $("#viewerZoomIn", dialog);
    var zoomOutBtn = $("#viewerZoomOut", dialog);
    var zoomResetBtn = $("#viewerZoomReset", dialog);
    var downloadEl = $("#viewerDownload", dialog);
    var fullBtn = $("#viewerFullscreen", dialog);
    var stage = $("#viewerStage", dialog);

    var MIN_ZOOM = 1;
    var MAX_ZOOM = 4;
    var STEP = 0.5;
    var list = [];
    var index = 0;
    var lastTrigger = null;
    var scale = 1;
    var tx = 0;
    var ty = 0;
    var pointers = new Map();
    var drag = null;
    var pinch = null;
    var swipe = null;

    function pad(num) { return String(num).padStart(2, "0"); }
    function clamp(value, min, max) { return Math.min(max, Math.max(min, value)); }

    function stageMetrics() {
      var cs = window.getComputedStyle(stage);
      var rect = stage.getBoundingClientRect();
      var padL = parseFloat(cs.paddingLeft) || 0;
      var padR = parseFloat(cs.paddingRight) || 0;
      var padT = parseFloat(cs.paddingTop) || 0;
      var padB = parseFloat(cs.paddingBottom) || 0;
      return {
        width: Math.max(0, stage.clientWidth - padL - padR),
        height: Math.max(0, stage.clientHeight - padT - padB),
        centerX: rect.left + stage.clientWidth / 2,
        centerY: rect.top + stage.clientHeight / 2
      };
    }

    function clampPan() {
      var m = stageMetrics();
      var maxX = Math.max(0, (img.clientWidth * scale - m.width) / 2);
      var maxY = Math.max(0, (img.clientHeight * scale - m.height) / 2);
      tx = clamp(tx, -maxX, maxX);
      ty = clamp(ty, -maxY, maxY);
    }

    function applyTransform() {
      img.style.transform = "translate3d(" + tx + "px, " + ty + "px, 0) scale(" + scale + ")";
      var zoomed = scale > 1.005;
      img.classList.toggle("is-grabbable", zoomed);
      stage.classList.toggle("is-zoomed", zoomed);
      if (zoomResetBtn) zoomResetBtn.textContent = Math.round(scale * 100) + "%";
      if (zoomOutBtn) zoomOutBtn.disabled = scale <= MIN_ZOOM + 0.005;
      if (zoomInBtn) zoomInBtn.disabled = scale >= MAX_ZOOM - 0.005;
    }

    function resetView() {
      scale = 1;
      tx = 0;
      ty = 0;
      img.classList.remove("is-dragging");
      applyTransform();
    }

    function zoomAt(target, clientX, clientY) {
      var next = clamp(Math.round(target * 100) / 100, MIN_ZOOM, MAX_ZOOM);
      if (next <= 1.005) {
        scale = 1;
        tx = 0;
        ty = 0;
        applyTransform();
        return;
      }

      var m = stageMetrics();
      var cx = typeof clientX === "number" ? clientX : m.centerX;
      var cy = typeof clientY === "number" ? clientY : m.centerY;
      var px = cx - m.centerX;
      var py = cy - m.centerY;
      var ratio = next / scale;
      tx = px - (px - tx) * ratio;
      ty = py - (py - ty) * ratio;
      scale = next;
      clampPan();
      applyTransform();
    }

    function render() {
      var card = list[index];
      if (!card) return;
      var data = card.dataset;

      resetView();
      img.src = data.full || "";
      img.alt = data.alt || data.title || "";
      if (cat) cat.textContent = data.catLabel || "";
      if (title) title.textContent = data.title || "";
      if (desc) desc.textContent = data.desc || "";
      if (counter) counter.textContent = pad(index + 1) + " / " + pad(list.length);

      if (downloadEl) {
        downloadEl.href = data.full || "#";
        downloadEl.setAttribute("download", data.file || "fotografia.jpg");
      }

      if (tagsEl) {
        tagsEl.innerHTML = "";
        (data.tags || "").split(",").forEach(function (tag) {
          var clean = tag.trim();
          if (!clean) return;
          var span = document.createElement("span");
          span.textContent = clean;
          tagsEl.appendChild(span);
        });
      }

      var single = list.length < 2;
      if (prevBtn) prevBtn.hidden = single;
      if (nextBtn) nextBtn.hidden = single;

      if (list.length > 1) {
        [list[(index + 1) % list.length], list[(index - 1 + list.length) % list.length]].forEach(function (near) {
          if (near && near.dataset.full) {
            var preload = new Image();
            preload.src = near.dataset.full;
          }
        });
      }
    }

    function move(direction) {
      if (list.length < 2) return;
      index = (index + direction + list.length) % list.length;
      render();
    }

    function openViewer(card, trigger) {
      if (!card) return;
      list = visible.indexOf(card) !== -1 ? visible.slice() : [card];
      index = Math.max(0, list.indexOf(card));
      lastTrigger = trigger || null;
      pointers.clear();
      drag = null;
      pinch = null;
      swipe = null;
      render();
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
      document.body.classList.add("viewer-open");
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    }

    function closeViewer() {
      if (typeof dialog.close === "function" && dialog.open) dialog.close();
      else {
        dialog.removeAttribute("open");
        document.body.classList.remove("viewer-open");
        resetView();
        if (lastTrigger) lastTrigger.focus({ preventScroll: true });
      }
    }

    $$("[data-photo]", root).forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        openViewer(trigger.closest("[data-photo-card]"), trigger);
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeViewer);
    if (prevBtn) prevBtn.addEventListener("click", function () { move(-1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { move(1); });
    if (zoomInBtn) zoomInBtn.addEventListener("click", function () { zoomAt(scale + STEP); });
    if (zoomOutBtn) zoomOutBtn.addEventListener("click", function () { zoomAt(scale - STEP); });
    if (zoomResetBtn) zoomResetBtn.addEventListener("click", resetView);

    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) closeViewer();
    });

    dialog.addEventListener("close", function () {
      document.body.classList.remove("viewer-open");
      resetView();
      pointers.clear();
      drag = null;
      pinch = null;
      swipe = null;
      list = [];
      if (document.fullscreenElement === dialog && document.exitFullscreen) {
     document.exitFullscreen(); } catch (error) { /* sem ecrã inteiro */ }
      }
      if (lastTrigger) lastTrigger.focus({ preventScroll: true });
    });

    dialog.addEventListener("keydown", function (event) {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
      else if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
      else if (event.key === "+" || event.key === "=") { event.preventDefault(); zoomAt(scale + STEP); }
      else if (event.key === "-" || event.key === "_") { event.preventDefault(); zoomAt(scale - STEP); }
      else if (event.key === "0") { event.preventDefault(); resetView(); }
    });

    if (fullBtn) {
      if (typeof dialog.requestFullscreen !== "function") {
        fullBtn.hidden = true;
      } else {
        fullBtn.addEventListener("click", function () {
          if (document.fullscreenElement === dialog) {
            if (document.exitFullscreen) document.exitFullscreen();
          } else {
            var request = dialog.requestFullscreen();
            if (request && typeof request.catch === "function") request.catch(function () { /* recusado */ });
          }
        });
        document.addEventListener("fullscreenchange", function () {
          var on = document.fullscreenElement === dialog;
          var label = on ? "Sair de ecrã inteiro" : "Ecrã inteiro";
          fullBtn.setAttribute("aria-label", label);
          fullBtn.setAttribute("title", label);
          var span = $("span", fullBtn);
          if (span) span.textContent = label;
          if (dialog.open) {
            clampPan();
            applyTransform();
          }
        });
      }
    }

    img.addEventListener("load", function () {
      if (dialog.open) {
        clampPan();
        applyTransform();
      }
    });

    img.addEventListener("dblclick", function (event) {
      event.preventDefault();
      if (scale > 1.005) resetView();
      else zoomAt(2.2, event.clientX, event.clientY);
    });

    stage.addEventListener("wheel", function (event) {
      if (!dialog.open) return;
      event.preventDefault();
      var delta = event.deltaY;
      if (event.deltaMode === 1) delta *= 16;
      else if (event.deltaMode === 2) delta *= 400;
      zoomAt(scale * Math.exp(-delta * 0.0016), event.clientX, event.clientY);
    }, { passive: false });

    function pointerList() {
      return Array.from(pointers.values());
    }

    stage.addEventListener("pointerdown", function (event) {
      if (event.target.closest("button")) return;
      if (event.pointerType === "mouse" && event.button !== 0) return;

      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

      if (pointers.size === 2) {
        var pts = pointerList();
        var p1 = pts[0];
        var p2 = pts[1];
        pinch = {
          dist: Math.max(1, Math.hypot(p1.x - p2.x, p1.y - p2.y)),
          scale: scale,
          x: tx,
          y: ty,
          startX: (p1.x + p2.x) / 2,
          startY: (p1.y + p2.y) / 2
        };
        drag = null;
        swipe = null;
        img.classList.remove("is-dragging");
        try { stage.setPointerCapture(event.pointerId); } catch (error) { /* sem captura */ }
        event.preventDefault();
        return;
      }

      if (pointers.size !== 1) return;

      if (scale > 1.005) {
        drag = { id: event.pointerId, startX: event.clientX, startY: event.clientY, baseX: tx, baseY: ty };
        img.classList.add("is-dragging");
        try { stage.setPointerCapture(event.pointerId); } catch (error) { /* sem captura */ }
        event.preventDefault();
      } else {
        swipe = { id: event.pointerId, startX: event.clientX, startY: event.clientY };
      }
    });

    stage.addEventListener("pointermove", function (event) {
      if (!pointers.has(event.pointerId)) return;
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

      if (pinch && pointers.size === 2) {
        var pts = pointerList();
        var p1 = pts[0];
        var p2 = pts[1];
        var dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
        var midX = (p1.x + p2.x) / 2;
        var midY = (p1.y + p2.y) / 2;
        var target = clamp(pinch.scale * (dist / pinch.dist), MIN_ZOOM, MAX_ZOOM);
        scale = pinch.scale;
        tx = pinch.x + (midX - pinch.startX);
        ty = pinch.y + (midY - pinch.startY);
        zoomAt(target, midX, midY);
        event.preventDefault();
        return;
      }

      if (drag && drag.id === event.pointerId) {
        tx = drag.baseX + (event.clientX - drag.startX);
        ty = drag.baseY + (event.clientY - drag.startY);
        clampPan();
        applyTransform();
        event.preventDefault();
      }
    });

    function endPointer(event) {
      if (!pointers.has(event.pointerId)) return;
      pointers.delete(event.pointerId);

      if (pinch) {
        if (pointers.size < 2) {
          pinch = null;
          drag = null;
          swipe = null;
          if (pointers.size === 1 && scale > 1.005) {
            var rest = pointers.entries().next().value;
            drag = { id: rest[0], startX: rest[1].x, startY: rest[1].y, baseX: tx, baseY: ty };
            img.classList.add("is-dragging");
          }
        }
        return;
      }

      if (drag && drag.id === event.pointerId) {
        drag = null;
        img.classList.remove("is-dragging");
        return;
      }

      if (swipe && swipe.id === event.pointerId) {
        var dx = event.clientX - swipe.startX;
        var dy = event.clientY - swipe.startY;
        swipe = null;
        if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.4) move(dx < 0 ? 1 : -1);
      }
    }

    stage.addEventListener("pointerup", endPointer);
    stage.addEventListener("pointercancel", endPointer);

    window.addEventListener("resize", function () {
      if (!dialog.open) return;
      clampPan();
      applyTransform();
    });

    resetView();
  })();

  /* ------------------------------ Perguntas frequentes ------------------- */
  (function initAccordions() {
    $$("[data-accordion]").forEach(function (accordion) {
      var items = $$(".acc-item", accordion);

      function setItem(item, open) {
        var trigger = $(".acc-trigger", item);
        var panel = $(".acc-panel", item);
        item.classList.toggle("is-open", open);
        trigger.setAttribute("aria-expanded", String(open));
        panel.inert = !open;
      }

      items.forEach(function (item) {
        var trigger = $(".acc-trigger", item);
        var panel = $(".acc-panel", item);
        var initiallyOpen = item.classList.contains("is-open");
        panel.inert = !initiallyOpen;
        trigger.addEventListener("click", function () {
          var willOpen = !item.classList.contains("is-open");
          items.forEach(function (other) {
            if (other !== item) setItem(other, false);
          });
          setItem(item, willOpen);
        });
      });
    });
  })();

  /* ------------------------------ Formulário para WhatsApp --------------- */
  (function initQuoteForm() {
    var form = $("#quoteForm");
    if (!form) return;

    var status = $("#formStatus");
    var serviceSelect = $("#servico");

    /* Pré-seleciona o serviço indicado no endereço (?servico=gruas) */
    try {
      var param = new URLSearchParams(window.location.search).get("servico");
      if (param && serviceSelect) {
        var hasOption = Array.prototype.slice.call(serviceSelect.options).some(function (option) {
          return option.value === param;
        });
        if (hasOption) serviceSelect.value = param;
      }
    } catch (error) { /* sem suporte a URLSearchParams */ }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var data = new FormData(form);
      var get = function (key) { return String(data.get(key) || "").trim(); };
      var selected = serviceSelect && serviceSelect.options[serviceSelect.selectedIndex];
      var serviceLabel = selected ? selected.textContent.trim() : get("servico");

      var lines = [
        "Olá, H3i Comercial! Gostaria de solicitar apoio para uma opera??o.",
        "",
        "Nome: " + get("nome"),
        get("empresa") ? "Empresa: " + get("empresa") : "",
        "Telefone: " + get("telefone"),
        get("local") ? "Local: " + get("local") : "",
        "Serviço: " + serviceLabel,
        "Tipo de pedido: " + get("urgencia"),
        "",
        "Detalhes da opera??o:",
        get("detalhes")
      ].filter(function (line) { return line !== ""; });

      var url = "https://wa.me/244933220976?text=" + encodeURIComponent(lines.join("\n"));

      if (status) {
        status.classList.remove("is-error");
        status.textContent = "A abrir o WhatsApp com o resumo do seu pedido...";
      }

      var win = null;
      try { win = window.open(url, "_blank"); } catch (error) { win = null; }

      if (win) {
        try { win.opener = null; } catch (error) { /* origem diferente */ }
      } else {
        if (status) status.textContent = "A redirecionar para o WhatsApp...";
        window.location.href = url;
      }
    });
  })();

  /* ------------------------------ Consentimento de cookies --------------- */
  (function initCookieConsent() {
    try {
    var KEY = "h3i_cookie_consent";
    var VERSION = "2026-12-22";
    var defaults = { necessary: true, functional: false, analytics: false, marketing: false };
    var banner = null;

    function load() {
      try {
        var raw = localStorage.getItem(KEY);
        if (!raw) return null;
        var data = JSON.parse(raw);
        if (!data || data.version !== VERSION || !data.choices) return null;
        return data;
      } catch (e) { return null; }
    }

    function save(choices) {
      var data = {
        version: VERSION,
        timestamp: new Date().toISOString(),
        choices: {
          necessary: true,
          functional: !!choices.functional,
          analytics: !!choices.analytics,
          marketing: !!choices.marketing
        }
      };
      try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {}
      apply(data.choices);
      hideBanner();
      announce(data.choices);
      return data;
    }

    function announce(choices) {
      var status = $("#consentStatus");
      if (status) status.textContent = "Preferências de cookies guardadas.";
      document.dispatchEvent(new CustomEvent("h3i:consent", { detail: { choices: choices } }));
    }

    function apply(choices) {
      $("[data-consent-src]").forEach(function (el) {
        var cat = el.getAttribute("data-consent-category") || "functional";
        var allowed = !!choices[cat];
        var placeholder = el.parentElement && el.parentElement.querySelector("[data-consent-placeholder]");
        if (allowed) {
          if (!el.getAttribute("src")) {
            var src = el.getAttribute("data-consent-src");
            if (src) el.setAttribute("src", src);
          }
          el.style.display = "";
          if (placeholder) placeholder.hidden = true;
        } else {
          if (el.getAttribute("src")) el.removeAttribute("src");
          el.style.display = "none";
          if (placeholder) placeholder.hidden = false;
        }
      });
    }

    function ensureBanner() {
      if (banner) return banner;
      banner = document.createElement("div");
      banner.className = "consent-banner";
      banner.id = "consentBanner";
      banner.setAttribute("role", "dialog");
      banner.setAttribute("aria-modal", "false");
      banner.setAttribute("aria-label", "Preferências de cookies");
      banner.innerHTML =
        '<div class="consent-banner__inner">' +
          '<div class="consent-banner__copy">' +
            '<p class="consent-banner__eyebrow">Privacidade e cookies</p>' +
            '<h2 class="consent-banner__title">A sua privacidade importa.</h2>' +
            '<p class="consent-banner__text">Utilizamos cookies estritamente necessários para o funcionamento do site e, apenas com a sua autorização, recursos opcionais de terceiros como o mapa do Google. Pode aceitar, rejeitar os opcionais ou personalizar a sua escolha. Consulte a <a href="/politica-de-cookies">Política de Cookies</a> e a <a href="/politica-de-privacidade">Política de Privacidade</a>.</p>' +
          '</div>' +
          '<div class="consent-banner__actions">' +
            '<button class="btn btn--white btn--sm" type="button" data-consent-accept>Aceitar todos</button>' +
            '<button class="btn btn--outline-light btn--sm" type="button" data-consent-reject>Rejeitar opcionais</button>' +
            '<button class="consent-banner__link" type="button" data-consent-customize>Personalizar</button>' +
          '</div>' +
        '</div>' +
        '<div class="consent-panel" id="consentPanel" hidden>' +
          '<div class="consent-panel__inner">' +
            '<div class="consent-option">' +
              '<div><strong>Estritamente necessários</strong><p>Sempre activos. Necessários para funções básicas e para guardar a sua escolha de cookies.</p></div>' +
              '<span class="consent-pill">Sempre activo</span>' +
            '</div>' +
            '<label class="consent-option">' +
              '<div><strong>Funcionais / terceiros</strong><p>Permitem recursos externos como o mapa do Google na página de contacto.</p></div>' +
              '<input type="checkbox" id="consentFunctional">' +
            '</label>' +
            '<label class="consent-option">' +
              '<div><strong>Analíticos</strong><p>Não utilizados actualmente. Só serão activados se forem adicionados e autorizados.</p></div>' +
              '<input type="checkbox" id="consentAnalytics">' +
            '</label>' +
            '<label class="consent-option">' +
              '<div><strong>Marketing</strong><p>Não utilizados actualmente. Só serão activados se forem adicionados e autorizados.</p></div>' +
              '<input type="checkbox" id="consentMarketing">' +
            '</label>' +
            '<div class="consent-panel__actions">' +
              '<button class="btn btn--dark btn--sm" type="button" data-consent-save>Guardar preferências</button>' +
              '<button class="consent-banner__link" type="button" data-consent-close>Fechar</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<p class="sr-only" id="consentStatus" role="status" aria-live="polite"></p>';
      document.body.appendChild(banner);

      $("[data-consent-accept]", banner).addEventListener("click", function () { save({ necessary: true, functional: true, analytics: true, marketing: true }); });
      $("[data-consent-reject]", banner).addEventListener("click", function () { save({ necessary: true, functional: false, analytics: false, marketing: false }); });
      $("[data-consent-customize]", banner).addEventListener("click", function () {
        var panel = $("#consentPanel", banner);
        var open = panel.hasAttribute("hidden");
        if (open) {
          var current = (load() || { choices: defaults }).choices;
          $("#consentFunctional", banner).checked = !!current.functional;
          $("#consentAnalytics", banner).checked = !!current.analytics;
          $("#consentMarketing", banner).checked = !!current.marketing;
          panel.removeAttribute("hidden");
        } else {
          panel.setAttribute("hidden", "");
        }
      });
      $("[data-consent-save]", banner).addEventListener("click", function () {
        save({
          necessary: true,
          functional: $("#consentFunctional", banner).checked,
          analytics: $("#consentAnalytics", banner).checked,
          marketing: $("#consentMarketing", banner).checked
        });
      });
      $("[data-consent-close]", banner).addEventListener("click", function () {
        $("#consentPanel", banner).setAttribute("hidden", "");
      });
      return banner;
    }

    function showBanner() {
      ensureBanner().classList.add("is-visible");
    }
    function hideBanner() {
      if (banner) banner.classList.remove("is-visible");
    }
    function openPreferences() {
      showBanner();
      var panel = $("#consentPanel", banner);
      var current = (load() || { choices: defaults }).choices;
      $("#consentFunctional", banner).checked = !!current.functional;
      $("#consentAnalytics", banner).checked = !!current.analytics;
      $("#consentMarketing", banner).checked = !!current.marketing;
      panel.removeAttribute("hidden");
      window.scrollTo({ top: document.body.scrollHeight, behavior: reduceMotion ? "auto" : "smooth" });
    }

    document.addEventListener("click", function (event) {
      var trigger = event.target.closest("[data-open-consent]");
      if (!trigger) return;
      event.preventDefault();
      openPreferences();
    });

    var existing = load();
    if (existing) {
      apply(existing.choices);
    } else {
      apply(defaults);
      if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", showBanner);
      else showBanner();
    }
  })();
})();
