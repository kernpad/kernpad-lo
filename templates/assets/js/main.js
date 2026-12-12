/* kernpad-lo theme behaviors — vanilla JS, no dependencies */
(function () {
  "use strict";
  var docEl = document.documentElement;
  var I18N = window.KP_I18N || {};
  var t = function (key, fallback) {
    return I18N[key] || fallback;
  };
  var fmt = function (template, value) {
    return String(template).replace("{0}", value);
  };

  /* ---------- Theme toggle ---------- */
  var toggle = document.getElementById("themeToggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var cur = docEl.getAttribute("data-theme") || "dark";
      var next = cur === "dark" ? "light" : "dark";
      docEl.setAttribute("data-theme", next);
      docEl.setAttribute("data-color-scheme", next);
      try { localStorage.setItem("kp-theme", next); } catch (e) {}
    });
  }

  /* ---------- Follow system color scheme ---------- */
  if (window.matchMedia) {
    var colorMedia = window.matchMedia("(prefers-color-scheme: dark)");
    colorMedia.addEventListener("change", function (event) {
      var saved = null;
      try { saved = localStorage.getItem("kp-theme"); } catch (e) {}
      var fallback = docEl.getAttribute("data-color-default");
      if (saved || fallback !== "system") return;
      var scheme = event.matches ? "dark" : "light";
      docEl.setAttribute("data-theme", scheme);
      docEl.setAttribute("data-color-scheme", scheme);
    });
  }

  /* ---------- Site search (official PluginSearchWidget) ---------- */
  var searchTriggers = document.querySelectorAll(".js-search-trigger");
  var openSearch = function () {
    if (window.SearchWidget && typeof window.SearchWidget.open === "function") {
      window.SearchWidget.open();
    }
  };
  if (searchTriggers.length) {
    searchTriggers.forEach(function (trigger) {
      trigger.addEventListener("click", openSearch);
    });
    document.addEventListener("keydown", function (e) {
      var target = e.target;
      var typing = target && target.matches && (target.matches("input, textarea, select") || target.isContentEditable);
      var shortcut = (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k";
      var slash = e.key === "/" && !typing && !e.ctrlKey && !e.metaKey && !e.altKey;
      if ((shortcut || slash) && window.SearchWidget && typeof window.SearchWidget.open === "function") {
        e.preventDefault();
        openSearch();
      }
    });
  }

  /* ---------- Mobile nav ---------- */
  var navToggle = document.getElementById("navToggle");
  var nav = document.querySelector(".site-nav");
  var siteHeader = document.querySelector(".site-header");
  if (navToggle && nav) {
    var closeMobileNav = function (restoreFocus) {
      nav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", t("navOpen", "打开导航"));
      if (restoreFocus) navToggle.focus();
    };
    navToggle.addEventListener("click", function () {
      if (!nav.classList.contains("open")) {
        nav.classList.add("open");
        navToggle.setAttribute("aria-expanded", "true");
        navToggle.setAttribute("aria-label", t("navClose", "关闭导航"));
        var firstLink = nav.querySelector("a, button");
        if (firstLink) firstLink.focus();
      } else {
        closeMobileNav(true);
      }
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeMobileNav(false);
    });
    document.addEventListener("click", function (e) {
      if (nav.classList.contains("open") && siteHeader && !siteHeader.contains(e.target)) closeMobileNav(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) closeMobileNav(true);
    });
    window.matchMedia("(min-width: 961px)").addEventListener("change", function (e) {
      if (e.matches) closeMobileNav(false);
    });
  }

  /* ---------- User menu ---------- */
  var userMenuToggle = document.getElementById("userMenuToggle");
  var userMenu = document.getElementById("userMenu");
  if (userMenuToggle && userMenu) {
    var closeUserMenu = function (restoreFocus) {
      userMenu.hidden = true;
      userMenuToggle.setAttribute("aria-expanded", "false");
      userMenuToggle.setAttribute("aria-label", t("userMenuOpen", "打开用户菜单"));
      if (restoreFocus) userMenuToggle.focus();
    };
    userMenuToggle.addEventListener("click", function () {
      if (userMenu.hidden) {
        userMenu.hidden = false;
        userMenuToggle.setAttribute("aria-expanded", "true");
        userMenuToggle.setAttribute("aria-label", t("userMenuClose", "关闭用户菜单"));
        var firstLink = userMenu.querySelector("a");
        if (firstLink) firstLink.focus();
      } else {
        closeUserMenu(true);
      }
    });
    document.addEventListener("click", function (e) {
      if (!userMenu.hidden && !e.target.closest(".user-menu")) closeUserMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !userMenu.hidden) closeUserMenu(true);
    });
  }

  /* ---------- Current user profile ---------- */
  var currentUserRoot = document.querySelector("[data-current-user]");
  if (currentUserRoot) {
    fetch("/apis/uc.api.halo.run/v1alpha1/users/-", { credentials: "same-origin", headers: { "Accept": "application/json" } })
      .then(function (response) { return response.ok ? response.json() : null; })
      .then(function (profile) {
        if (!profile || !profile.user) return;
        var user = profile.user;
        var displayName = (user.spec && user.spec.displayName) || user.metadata.name;
        currentUserRoot.querySelectorAll("[data-user-display]").forEach(function (el) { el.textContent = displayName; });
        if (userMenuToggle) userMenuToggle.setAttribute("title", displayName);
        var avatar = user.spec && user.spec.avatar;
        if (!avatar) return;
        currentUserRoot.querySelectorAll("[data-user-avatar]").forEach(function (img) {
          img.addEventListener("load", function () {
            img.hidden = false;
            currentUserRoot.querySelectorAll("[data-user-fallback]").forEach(function (el) { el.hidden = true; });
          });
          img.addEventListener("error", function () { img.hidden = true; });
          img.src = avatar;
          img.alt = fmt(t("avatarAlt", "{0} 的头像"), displayName);
        });
      })
      .catch(function () {});
  }

  /* ---------- Documentation navigation ---------- */
  var docFilter = document.querySelector("[data-doc-filter]");
  if (docFilter) {
    var docNavItems = Array.prototype.slice.call(document.querySelectorAll("[data-doc-nav-item]"));
    var docFilterEmpty = document.querySelector("[data-doc-filter-empty]");
    docFilter.addEventListener("input", function () {
      var query = docFilter.value.trim().toLowerCase();
      var visibleCount = 0;
      docNavItems.forEach(function (item) {
        var searchText = item.getAttribute("data-search-text") || item.textContent;
        var visible = !query || searchText.toLowerCase().includes(query);
        item.hidden = !visible;
        if (visible) visibleCount++;
      });
      if (docFilterEmpty) docFilterEmpty.hidden = visibleCount !== 0;
    });
  }
  var disclosureMedia = window.matchMedia("(max-width: 960px)");
  var syncDisclosures = function () {
    document.querySelectorAll("[data-docs-disclosure], [data-toc-disclosure]").forEach(function (details) {
      details.open = !disclosureMedia.matches;
    });
  };
  if (document.querySelector("[data-docs-disclosure], [data-toc-disclosure]")) {
    syncDisclosures();
    disclosureMedia.addEventListener("change", syncDisclosures);
  }

  /* ---------- Cart quantity badge ---------- */
  var cartLink = document.querySelector("[data-cart-link]");
  if (cartLink) {
    var cartBadge = cartLink.querySelector("[data-cart-count]");
    var updateCartBadge = function () {
      fetch("/shop/cart/items", { credentials: "same-origin", headers: { "Accept": "application/json" } })
        .then(function (response) {
          var type = response.headers.get("content-type") || "";
          if (!response.ok || !type.includes("application/json")) return null;
          return response.json();
        })
        .then(function (items) {
          if (!Array.isArray(items)) return;
          var count = items.reduce(function (total, item) { return total + (Number(item.quantity) || 0); }, 0);
          cartBadge.textContent = count > 99 ? "99+" : String(count);
          cartBadge.hidden = count === 0;
          var label = count > 0 ? fmt(t("cartCount", "购物车，共 {0} 件商品"), count) : t("cartEmpty", "购物车，当前为空");
          cartLink.setAttribute("aria-label", label);
          cartLink.setAttribute("title", label);
        })
        .catch(function () { cartBadge.hidden = true; });
    };
    updateCartBadge();
    document.addEventListener("shop:cart-updated", updateCartBadge);
    window.addEventListener("focus", updateCartBadge);
    window.kernpadRefreshCart = updateCartBadge;
  }

  /* ---------- Reading progress bar ---------- */
  var bar = document.getElementById("progressBar");
  if (bar) {
    var onScroll = function () {
      var h = document.documentElement;
      var scrolled = h.scrollTop || document.body.scrollTop;
      var max = (h.scrollHeight - h.clientHeight) || 1;
      bar.style.width = Math.min(100, (scrolled / max) * 100) + "%";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Article tables, heading anchors and TOC ---------- */
  var tocList = document.getElementById("tocList");
  var article = document.querySelector(".article-content");
  var headings = [];
  if (article) {
    article.querySelectorAll("table").forEach(function (table, index) {
      if (table.parentElement.classList.contains("table-wrapper")) return;
      var wrapper = document.createElement("div");
      wrapper.className = "table-wrapper";
      wrapper.tabIndex = 0;
      wrapper.setAttribute("role", "region");
      wrapper.setAttribute("aria-label", fmt(t("tableScroll", "数据表格 {0}，可横向滚动"), index + 1));
      table.parentNode.insertBefore(wrapper, table);
      wrapper.appendChild(table);
    });
    headings = Array.prototype.slice.call(article.querySelectorAll("h2, h3, h4"));
    var usedIds = {};
    headings.forEach(function (h, i) {
      var id = h.id || "kp-h-" + i;
      if (usedIds[id]) id += "-" + i;
      usedIds[id] = true;
      h.id = id;
      if (!h.querySelector(".heading-anchor")) {
        var anchor = document.createElement("a");
        anchor.className = "heading-anchor";
        anchor.href = "#" + id;
        anchor.setAttribute("aria-label", t("anchorLink", "链接到本节"));
        anchor.textContent = "#";
        h.appendChild(anchor);
      }
    });
  }
  if (tocList && headings.length) {
    var idMap = {};
    headings.forEach(function (h) {
      var headingText = h.textContent.replace(/\s*#$/, "").trim();
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "#" + h.id;
      a.textContent = headingText;
      if (h.tagName === "H3") a.classList.add("toc-h3");
      if (h.tagName === "H4") a.classList.add("toc-h4");
      li.appendChild(a);
      tocList.appendChild(li);
      idMap[h.id] = a;
      a.addEventListener("click", function (e) {
        e.preventDefault();
        h.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
        history.replaceState(null, "", "#" + h.id);
      });
    });

    if ("IntersectionObserver" in window) {
      var visible = {};
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { visible[en.target.id] = en.isIntersecting; });
        var active = null;
        for (var i = 0; i < headings.length; i++) {
          if (visible[headings[i].id]) { active = headings[i].id; break; }
        }
        Object.keys(idMap).forEach(function (id) {
          var selected = id === active;
          idMap[id].classList.toggle("active", selected);
          if (selected) idMap[id].setAttribute("aria-current", "location");
          else idMap[id].removeAttribute("aria-current");
        });
      }, { rootMargin: "-80px 0px -70% 0px", threshold: 0 });
      headings.forEach(function (h) { io.observe(h); });
    }
  } else if (tocList) {
    var emptyToc = tocList.closest("details");
    if (emptyToc) emptyToc.hidden = true;
  }

  /* ---------- Accessible modals ---------- */
  var activeModal = null;
  var lastFocused = null;
  var bodyOverflow = "";
  var focusableSelector = "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])";
  var openModal = function (modal, trigger) {
    if (!modal) return;
    if (activeModal && activeModal !== modal) activeModal.hidden = true;
    lastFocused = trigger || document.activeElement;
    bodyOverflow = document.body.style.overflow;
    modal.hidden = false;
    activeModal = modal;
    document.body.style.overflow = "hidden";
    var first = modal.querySelector(focusableSelector);
    if (first) first.focus();
  };
  var closeModal = function (restoreFocus) {
    if (!activeModal) return;
    activeModal.hidden = true;
    activeModal = null;
    document.body.style.overflow = bodyOverflow;
    if (restoreFocus !== false && lastFocused && document.contains(lastFocused)) lastFocused.focus();
  };
  document.addEventListener("keydown", function (e) {
    if (!activeModal) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeModal(true);
      return;
    }
    if (e.key === "Tab") {
      var items = Array.prototype.slice.call(activeModal.querySelectorAll(focusableSelector)).filter(function (el) {
        return el.getClientRects().length > 0;
      });
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  /* ---------- Reward modal ---------- */
  var rewardBtn = document.getElementById("rewardBtn");
  var rewardModal = document.getElementById("rewardModal");
  if (rewardBtn && rewardModal) {
    rewardBtn.setAttribute("aria-haspopup", "dialog");
    rewardBtn.setAttribute("aria-controls", "rewardModal");
    rewardBtn.addEventListener("click", function () { openModal(rewardModal, rewardBtn); });
    rewardModal.querySelectorAll("[data-close]").forEach(function (el) {
      el.addEventListener("click", function () { closeModal(true); });
    });
  }

  /* ---------- Reading metrics and sharing ---------- */
  if (article) {
    var text = article.textContent || "";
    var chineseChars = (text.match(/[\u3400-\u9fff]/g) || []).length;
    var latinWords = (text.replace(/[\u3400-\u9fff]/g, " ").match(/[A-Za-z0-9]+(?:['-][A-Za-z0-9]+)*/g) || []).length;
    var totalWords = chineseChars + latinWords;
    var readingMinutes = Math.max(1, Math.ceil(chineseChars / 400 + latinWords / 200));
    document.querySelectorAll("[data-word-count]").forEach(function (el) {
      el.textContent = fmt(t("wordCount", "{0} 字"), totalWords);
    });
    document.querySelectorAll("[data-reading-time]").forEach(function (el) {
      el.textContent = fmt(t("readingTime", "约 {0} 分钟"), readingMinutes);
    });
  }

  var shareFeedback = function (button, message) {
    var container = button.closest(".post-share");
    var feedback = container && container.querySelector(".share-feedback");
    if (!feedback) return;
    feedback.textContent = message;
    clearTimeout(feedback._clearTimer);
    feedback._clearTimer = setTimeout(function () { feedback.textContent = ""; }, 2200);
  };
  var copyText = function (value, done) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(value).then(done).catch(function () { fallbackCopy(value, done); });
    } else {
      fallbackCopy(value, done);
    }
  };
  document.querySelectorAll("[data-copy-link]").forEach(function (button) {
    button.addEventListener("click", function () {
      copyText(window.location.href, function () { shareFeedback(button, t("linkCopied", "链接已复制")); });
    });
  });
  document.querySelectorAll("[data-share-post]").forEach(function (button) {
    button.addEventListener("click", function () {
      if (navigator.share) {
        navigator.share({ title: document.title, url: window.location.href }).then(function () {
          shareFeedback(button, t("shareDone", "分享完成"));
        }).catch(function (e) {
          if (e.name !== "AbortError") shareFeedback(button, t("shareFallback", "可使用复制链接分享"));
        });
      } else {
        copyText(window.location.href, function () { shareFeedback(button, t("linkCopiedPaste", "链接已复制，可粘贴分享")); });
      }
    });
  });

  /* ---------- Accessible article image lightbox ---------- */
  if (article) {
    var articleImages = Array.prototype.slice.call(article.querySelectorAll("img"));
    if (articleImages.length) {
      var lightbox = document.createElement("div");
      lightbox.className = "image-lightbox";
      lightbox.hidden = true;
      lightbox.setAttribute("role", "dialog");
      lightbox.setAttribute("aria-modal", "true");
      lightbox.setAttribute("aria-label", t("lightboxLabel", "图片预览"));
      lightbox.innerHTML = '<div class="lightbox-mask" data-lightbox-close aria-hidden="true"></div>' +
        '<figure class="lightbox-figure"><button class="lightbox-close" type="button" data-lightbox-close aria-label="' + t("lightboxClose", "关闭图片预览") + '">×</button>' +
        '<img class="lightbox-image" alt="" /><figcaption class="lightbox-caption"></figcaption></figure>';
      document.body.appendChild(lightbox);
      var lightboxImage = lightbox.querySelector(".lightbox-image");
      var lightboxCaption = lightbox.querySelector(".lightbox-caption");
      lightbox.querySelectorAll("[data-lightbox-close]").forEach(function (el) {
        el.addEventListener("click", function () { closeModal(true); });
      });
      articleImages.forEach(function (img) {
        if (!img.hasAttribute("loading")) img.setAttribute("loading", "lazy");
        img.setAttribute("decoding", "async");
        if (img.closest("a")) return;
        img.classList.add("article-zoomable");
        img.setAttribute("tabindex", "0");
        img.setAttribute("role", "button");
        img.setAttribute("aria-label", img.alt ? fmt(t("viewLargeAlt", "查看大图：{0}"), img.alt) : t("viewLarge", "查看大图"));
        var openImage = function () {
          lightboxImage.src = img.currentSrc || img.src;
          lightboxImage.alt = img.alt || "";
          lightboxCaption.textContent = img.alt || "";
          openModal(lightbox, img);
        };
        img.addEventListener("click", openImage);
        img.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openImage();
          }
        });
      });
    }
  }

  /* ---------- Copy code button ---------- */
  var pres = document.querySelectorAll(".article-content pre");
  pres.forEach(function (pre) {
    var code = pre.querySelector("code");
    if (!code) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "copy-code-btn";
    btn.textContent = t("copy", "复制");
    btn.setAttribute("aria-label", t("copyCode", "复制代码"));
    btn.setAttribute("aria-live", "polite");
    pre.appendChild(btn);
    btn.addEventListener("click", function () {
      var text = code.innerText;
      var done = function () {
        btn.textContent = t("copied", "已复制");
        setTimeout(function () { btn.textContent = t("copy", "复制"); }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () { fallbackCopy(text, done); });
      } else {
        fallbackCopy(text, done);
      }
    });
  });
  function fallbackCopy(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); done(); } catch (e) {}
    document.body.removeChild(ta);
  }

  /* copy button style injected once */
  var style = document.createElement("style");
  style.textContent =
    ".copy-code-btn{position:absolute;top:8px;right:10px;font-size:.72rem;padding:3px 10px;border-radius:6px;" +
    "border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.06);color:#cbd5e1;cursor:pointer;opacity:0;transition:.2s}" +
    ".article-content pre:hover .copy-code-btn,.article-content pre:focus-within .copy-code-btn,.copy-code-btn:focus-visible{opacity:1}" +
    ".copy-code-btn:hover{color:var(--kp-primary,#00ffa3);border-color:var(--kp-primary,#00ffa3)}";
  document.head.appendChild(style);
})();
