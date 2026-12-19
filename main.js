// ============================================================
//  $MEH - Memes Every Hour. Apathy is Alpha. On Ethereum.
//  Fill in CONTRACT_ADDRESS / X_URL / TELEGRAM_URL when ready.
//  Empty social links stay hidden automatically.
// ============================================================
const CONFIG = {
  CONTRACT_ADDRESS: "0x244c8f3638815f31dba7f5a2e34a00ccffed81b8",
  X_URL: "https://x.com/Meh_coinX",
  TELEGRAM_URL: ""
};

(function () {
  const CA = (CONFIG.CONTRACT_ADDRESS || "").trim();
  const hasCA = /^0x[a-fA-F0-9]{40}$/.test(CA);
  const LINKS = hasCA ? {
    buy: "https://app.uniswap.org/swap?chain=ethereum&inputCurrency=ETH&outputCurrency=" + CA,
    chart: "https://dexscreener.com/ethereum/" + CA,
    scan: "https://etherscan.io/token/" + CA
  } : null;
  const API = hasCA ? "https://api.dexscreener.com/tokens/v1/ethereum/" + CA : null;

  // 1. Contract address & Ethereum links
  const caEls = [document.getElementById("ca-val"), ...document.querySelectorAll("[data-ca-mirror]")].filter(Boolean);
  caEls.forEach(el => {
    if (hasCA) {
      el.textContent = CA;
      el.classList.remove("placeholder");
    } else {
      el.textContent = "Contract Address Coming Soon";
      el.classList.add("placeholder");
    }
  });

  if (LINKS) {
    Object.entries(LINKS).forEach(([key, url]) => {
      document.querySelectorAll('[data-link="' + key + '"]').forEach(a => {
        a.href = url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      });
    });
  }

  // 2. Social buttons (hidden when empty)
  const socials = {
    x: (CONFIG.X_URL || "").trim(),
    tg: (CONFIG.TELEGRAM_URL || "").trim()
  };
  const anySocial = Boolean(socials.x || socials.tg);
  document.querySelectorAll("[data-social]").forEach(el => {
    const key = el.getAttribute("data-social");
    const url = socials[key];
    if (url) {
      el.href = url;
      el.hidden = false;
    } else {
      el.hidden = true;
    }
  });
  document.querySelectorAll("[data-socials-wrap]").forEach(w => {
    w.hidden = !anySocial;
  });

  // 3. Copy CA + Toast
  const toast = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 2200);
  }

  document.querySelectorAll(".copy").forEach(btn => {
    btn.addEventListener("click", async () => {
      if (!hasCA) {
        showToast("Contract address coming soon");
        return;
      }
      try {
        await navigator.clipboard.writeText(CA);
      } catch (_) {
        const ta = document.createElement("textarea");
        ta.value = CA;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      const lbl = btn.querySelector("span");
      const old = lbl ? lbl.textContent : "Copy";
      if (lbl) lbl.textContent = "Copied";
      showToast("Contract address copied");
      setTimeout(() => { if (lbl) lbl.textContent = old; }, 1600);
    });
  });

  // 4. Floating Nav Scroll State & Mobile Drawer
  const navPill = document.querySelector(".nav-pill");
  const onScrollNav = () => {
    if (!navPill) return;
    navPill.classList.toggle("scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", onScrollNav, { passive: true });
  onScrollNav();

  const burger = document.getElementById("burger");
  const menu = document.getElementById("mobile-menu");
  if (burger && menu) {
    burger.addEventListener("click", () => {
      const open = menu.hidden;
      menu.hidden = !open;
      burger.setAttribute("aria-expanded", String(open));
    });
    menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
      menu.hidden = true;
      burger.setAttribute("aria-expanded", "false");
    }));
  }

  // 5. Subtle 3D Tilt on Hero Poster Card
  const tilt = document.getElementById("hero-tilt");
  if (tilt && window.matchMedia("(pointer: fine)").matches) {
    tilt.addEventListener("mousemove", e => {
      const r = tilt.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      tilt.style.transform = "rotateY(" + (x * 7).toFixed(2) + "deg) rotateX(" + (-y * 7).toFixed(2) + "deg)";
    });
    tilt.addEventListener("mouseleave", () => {
      tilt.style.transform = "rotateY(0deg) rotateX(0deg)";
    });
  }

  // 6. Dual-Direction Kinetic Marquee
  const phrasesA = ["APATHY IS ALPHA", "MEMES EVERY HOUR", "$MEH ON ETHEREUM", "ZERO EMOTIONS", "UP DOWN SIDEWAYS STILL MEH"];
  const phrasesB = ["BATTLE-HARDENED", "HEART RATE 60 BPM", "NO PANIC DETECTED", "PURE DEGEN APATHY", "MEH. WHATEVER."];
  function fillMarquee(id, items) {
    const el = document.getElementById(id);
    if (!el) return;
    const chunk = items.map(t => '<span>' + t + '</span><svg class="m-sep"><use href="#ic-diamond"/></svg>').join("");
    el.innerHTML = chunk + chunk + chunk + chunk;
  }
  fillMarquee("marquee-a", phrasesA);
  fillMarquee("marquee-b", phrasesB);

  // 7. THE APATHY TERMINAL (Interactive Market Mood Simulator + HTML5 Canvas)
  const SCENARIOS = {
    godcandle: {
      input: "INPUT: +400% GOD CANDLE",
      verdict: "MEH.",
      quote: '"Nice green bar. Still not opening the group chat."',
      cam: "FEED // CAM_01",
      badge: "UNBOTHERED",
      img: "assets/img/meh-money.webp",
      contain: true,
      cap: "Sitting on the stack. Zero adrenaline detected.",
      spikeColor: "#FFE600"
    },
    crash: {
      input: "INPUT: -65% FLASH CRASH",
      verdict: "DISCOUNT.",
      quote: '"Every dip is a discount. Or not. Whatever. Meh."',
      cam: "FEED // CAM_02",
      badge: "SNACKING",
      img: "assets/img/meme-buydip.webp",
      contain: false,
      cap: "Eating nachos while the timeline panics.",
      spikeColor: "#FF2E88"
    },
    sideways: {
      input: "INPUT: 14 DAYS SIDEWAYS",
      verdict: "STILL MEH.",
      quote: '"Up, down, sideways... still meh."',
      cam: "FEED // CAM_03",
      badge: "COUCH LOCK",
      img: "assets/img/meme-sideways.webp",
      contain: false,
      cap: "Chart doing nothing. Mascot also doing nothing.",
      spikeColor: "#FFE600"
    },
    meltdown: {
      input: "INPUT: CT MELTDOWN",
      verdict: "UNREAD.",
      quote: '"Timeline on fire. Turning the page. Still holding."',
      cam: "FEED // CAM_04",
      badge: "OFFLINE",
      img: "assets/img/meh-news.webp",
      contain: false,
      cap: "Reading the morning paper like nothing happened.",
      spikeColor: "#FF2E88"
    },
    ath: {
      input: "INPUT: NEW ALL-TIME HIGH",
      verdict: "COOL.",
      quote: '"I do not trade. I just HODL. Wake me up when we care."',
      cam: "FEED // CAM_05",
      badge: "HODL MODE",
      img: "assets/img/meme-hodl.webp",
      contain: false,
      cap: "Late night coffee. Same deadpan expression.",
      spikeColor: "#FFE600"
    }
  };

  const canvas = document.getElementById("apathy-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  let spikeAmp = 0;
  let spikeColor = "#FFE600";
  let phase = 0;

  function drawScope() {
    if (!ctx || !canvas) return;
    const w = canvas.width;
    const h = canvas.height;
    const mid = h * 0.52;

    ctx.fillStyle = "#08080B";
    ctx.fillRect(0, 0, w, h);

    // Subtle grid
    ctx.strokeStyle = "rgba(255,255,255,0.05)";
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 32) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 0; y < h; y += 32) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    // Center baseline
    ctx.strokeStyle = "rgba(255,255,255,0.12)";
    ctx.setLineDash([4, 6]);
    ctx.beginPath(); ctx.moveTo(0, mid); ctx.lineTo(w, mid); ctx.stroke();
    ctx.setLineDash([]);

    // Waveform: spikes briefly on scenario switch then dampens to calm 60 BPM flatline
    ctx.strokeStyle = spikeAmp > 4 ? spikeColor : "#FFE600";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let x = 0; x < w; x++) {
      const t = (x / w) * Math.PI * 10 + phase;
      const env = Math.sin((x / w) * Math.PI);
      const jitter = Math.sin(t * 2.7) * Math.cos(t * 1.3) * spikeAmp * env;
      // Tiny calm 60 BPM heartbeat blip
      const beatX = ((x + phase * 36) % 220) / 220;
      let beat = 0;
      if (beatX > 0.46 && beatX < 0.50) beat = -10 * Math.sin(((beatX - 0.46) / 0.04) * Math.PI);
      else if (beatX >= 0.50 && beatX < 0.53) beat = 6 * Math.sin(((beatX - 0.50) / 0.03) * Math.PI);
      const y = mid + jitter + beat;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    phase += 0.06;
    spikeAmp *= 0.92;
    if (spikeAmp < 0.25) spikeAmp = 0;
    requestAnimationFrame(drawScope);
  }
  if (ctx) requestAnimationFrame(drawScope);

  const scopeEvent = document.getElementById("scope-event");
  const scopeState = document.getElementById("scope-state");
  const teleVerdict = document.getElementById("tele-verdict");
  const verdictCopy = document.getElementById("verdict-copy");
  const artCam = document.getElementById("art-cam");
  const artBadge = document.getElementById("art-badge");
  const artFrame = document.getElementById("term-art-frame");
  const artImg = document.getElementById("term-art-img");
  const artCap = document.getElementById("art-cap");

  if (artFrame) artFrame.classList.add("contain-mode");

  document.querySelectorAll(".sc-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-sc");
      const data = SCENARIOS[key];
      if (!data) return;

      document.querySelectorAll(".sc-btn").forEach(b => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      spikeColor = data.spikeColor;
      spikeAmp = 44;

      if (scopeEvent) scopeEvent.textContent = data.input;
      if (scopeState) {
        scopeState.textContent = "DAMPENING...";
        setTimeout(() => { scopeState.textContent = "FLATLINE LOCKED"; }, 650);
      }
      if (teleVerdict) teleVerdict.textContent = data.verdict;
      if (verdictCopy) verdictCopy.textContent = data.quote;
      if (artCam) artCam.textContent = data.cam;
      if (artBadge) artBadge.textContent = data.badge;
      if (artCap) artCap.textContent = data.cap;

      if (artFrame && artImg) {
        artFrame.classList.add("swapping");
        setTimeout(() => {
          artImg.src = data.img;
          artFrame.classList.toggle("contain-mode", Boolean(data.contain));
          artFrame.classList.remove("swapping");
        }, 160);
      }
    });
  });

  // 8. Meme Archive Lightbox Modal
  const ARCHIVE = [
    { src: "assets/img/meh-news.webp", title: "MEME 01 — Breaking News: Still Meh", file: "meh-news.webp" },
    { src: "assets/img/meh-money.webp", title: "MEME 02 — Cash Stack Mascot", file: "meh-money.webp" },
    { src: "assets/img/meme-buydip.webp", title: "MEME 03 — Buy The Dip", file: "meh-buydip.webp" },
    { src: "assets/img/meme-hodl.webp", title: "MEME 04 — HODL Mentality", file: "meh-hodl.webp" },
    { src: "assets/img/meme-sideways.webp", title: "MEME 05 — Up, Down, Sideways", file: "meh-sideways.webp" },
    { src: "assets/img/meme-agent.webp", title: "MEME 06 — Agent Unbothered", file: "meh-meme-agent.webp" },
    { src: "assets/img/meme-beach.webp", title: "MEME 07 — Beach Day, Whatever", file: "meh-meme-beach.webp" },
    { src: "assets/img/meme-burn.webp", title: "MEME 08 — Bonfire Vibes", file: "meh-meme-burn.webp" },
    { src: "assets/img/meme-casino.webp", title: "MEME 09 — Casino Night", file: "meh-meme-casino.webp" },
    { src: "assets/img/meme-lowrider.webp", title: "MEME 10 — Lowrider Sunset", file: "meh-meme-lowrider.webp" },
    { src: "assets/img/meme-moon.webp", title: "MEME 11 — Moon Walk Mascot", file: "meh-meme-moon.webp" }
  ];
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbTitle = document.getElementById("lb-title");
  const lbDl = document.getElementById("lb-dl");
  let lbIdx = 0;

  function openLightbox(idx) {
    if (!lb || !lbImg) return;
    lbIdx = (idx + ARCHIVE.length) % ARCHIVE.length;
    const item = ARCHIVE[lbIdx];
    lbImg.src = item.src;
    if (lbTitle) lbTitle.textContent = item.title;
    if (lbDl) { lbDl.href = item.src; lbDl.setAttribute("download", item.file); }
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    if (!lb) return;
    lb.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-zoom]").forEach(btn => {
    btn.addEventListener("click", () => openLightbox(Number(btn.getAttribute("data-zoom")) || 0));
  });
  document.querySelectorAll(".meme-card .meme-media").forEach(media => {
    media.addEventListener("click", () => {
      const card = media.closest(".meme-card");
      if (card) openLightbox(Number(card.getAttribute("data-meme-idx")) || 0);
    });
  });

  const lbClose = document.getElementById("lb-close");
  const lbCloseBg = document.getElementById("lb-close-bg");
  const lbPrev = document.getElementById("lb-prev");
  const lbNext = document.getElementById("lb-next");
  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lbCloseBg) lbCloseBg.addEventListener("click", closeLightbox);
  if (lbPrev) lbPrev.addEventListener("click", () => openLightbox(lbIdx - 1));
  if (lbNext) lbNext.addEventListener("click", () => openLightbox(lbIdx + 1));

  document.addEventListener("keydown", e => {
    if (!lb || lb.hidden) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowLeft") openLightbox(lbIdx - 1);
    else if (e.key === "ArrowRight") openLightbox(lbIdx + 1);
  });

  // 9. Live Dexscreener Feed (auto-activates when CONTRACT_ADDRESS is set)
  function fmtUsd(n) {
    if (n === undefined || n === null || Number.isNaN(Number(n))) return "TBA";
    const v = Number(n);
    if (v >= 1e9) return "$" + (v / 1e9).toFixed(2) + "B";
    if (v >= 1e6) return "$" + (v / 1e6).toFixed(2) + "M";
    if (v >= 1e3) return "$" + (v / 1e3).toFixed(1) + "K";
    if (v >= 1) return "$" + v.toFixed(2);
    return "$" + v.toPrecision(4);
  }
  function setStat(k, v) {
    const el = document.querySelector('[data-stat="' + k + '"]');
    if (el) el.textContent = v;
  }

  async function loadStats() {
    if (!API) return;
    try {
      const res = await fetch(API);
      if (!res.ok) return;
      const data = await res.json();
      const pairs = Array.isArray(data) ? data : (data.pairs || []);
      if (!pairs.length) return;
      pairs.sort((a, b) => (b.liquidity?.usd || 0) - (a.liquidity?.usd || 0));
      const p = pairs[0];
      setStat("price", p.priceUsd ? "$" + Number(p.priceUsd).toPrecision(4) : "TBA");
      setStat("mcap", fmtUsd(p.marketCap ?? p.fdv));
      setStat("liq", fmtUsd(p.liquidity?.usd));
      setStat("vol", fmtUsd(p.volume?.h24));
      const chg = p.priceChange?.h24;
      const chgEl = document.querySelector('[data-stat="chg"]');
      if (chgEl && chg !== undefined && chg !== null) {
        const num = Number(chg);
        chgEl.textContent = (num >= 0 ? "+" : "") + num.toFixed(2) + "%";
        chgEl.classList.toggle("up", num >= 0);
        chgEl.classList.toggle("dn", num < 0);
      }
      const dot = document.getElementById("feed-dot");
      const lbl = document.getElementById("feed-label");
      if (dot) dot.classList.add("live");
      if (lbl) lbl.textContent = "LIVE ON ETHEREUM";
    } catch (_) {
      // Keep clean TBA state on network failure
    }
  }
  if (hasCA) {
    loadStats();
    setInterval(loadStats, 30000);
  }

  // 10. Scroll Reveal
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add("in"));
  }
  // 11. Inline Mute / Unmute Toggles (hero + cinema reels)
  function syncSoundBtn(btn, video) {
    const on = !video.muted;
    btn.setAttribute("aria-pressed", String(on));
    const base = (btn.getAttribute("aria-label") || "").replace(/^(Unmute|Mute)\s*/, "");
    btn.setAttribute("aria-label", (on ? "Mute " : "Unmute ") + base);
  }
  document.querySelectorAll("[data-mute-toggle]").forEach(btn => {
    const host = btn.closest(".poster-canvas, .reel");
    const video = host ? host.querySelector("video") : null;
    if (!video) return;
    syncSoundBtn(btn, video);
    btn.addEventListener("click", e => {
      e.stopPropagation();
      video.muted = !video.muted;
      if (!video.muted && video.paused) video.play().catch(() => {});
      syncSoundBtn(btn, video);
    });
  });

  // Pause looping reels while off-screen (saves battery), resume when visible
  if ("IntersectionObserver" in window) {
    const vio = new IntersectionObserver(entries => {
      entries.forEach(en => {
        const v = en.target;
        if (en.isIntersecting) { if (v.paused) v.play().catch(() => {}); }
        else if (!v.paused) v.pause();
      });
    }, { threshold: 0.15 });
    document.querySelectorAll(".hero-video, .reel video").forEach(v => vio.observe(v));
  }

  // 12. MEH CINEMA full-screen modal
  const REELS = [
    { src: "assets/video/meh-hero-money.mp4", poster: "assets/video/meh-hero-money-poster.webp", title: "The Cash Stack", file: "meh-cash-stack.mp4" },
    { src: "assets/video/meh-buydip.mp4", poster: "assets/video/meh-buydip-poster.webp", title: "Buy The Dip", file: "meh-buy-the-dip.mp4" },
    { src: "assets/video/meh-sunset-ride.mp4", poster: "assets/video/meh-sunset-ride-poster.webp", title: "Sunset Ride", file: "meh-sunset-ride.mp4" },
    { src: "assets/video/meh-moon-eth.mp4", poster: "assets/video/meh-moon-eth-poster.webp", title: "Moon Walk", file: "meh-moon-walk.mp4" }
  ];
  const cm = document.getElementById("cinema-modal");
  const cmVideo = document.getElementById("cm-video");
  const cmTitle = document.getElementById("cm-title");
  const cmDl = document.getElementById("cm-dl");
  const cmMute = document.getElementById("cm-mute");
  const cmStrip = document.getElementById("cm-strip");
  let cmIdx = 0;
  let cmOpener = null;

  if (cmStrip) {
    cmStrip.innerHTML = REELS.map((r, i) =>
      '<button class="cm-thumb" type="button" data-cm-reel="' + i + '" aria-label="Play reel ' + (i + 1) + '">' +
      '<img src="' + r.poster + '" alt="" loading="lazy">' +
      '<span><span class="k">REEL 0' + (i + 1) + '</span><span class="v">' + r.title + '</span></span></button>'
    ).join("");
    cmStrip.querySelectorAll("[data-cm-reel]").forEach(b => {
      b.addEventListener("click", () => loadReel(Number(b.getAttribute("data-cm-reel")), true));
    });
  }

  function loadReel(idx, keepSound) {
    if (!cmVideo) return;
    cmIdx = (idx + REELS.length) % REELS.length;
    const r = REELS[cmIdx];
    const wasMuted = keepSound ? cmVideo.muted : false;
    cmVideo.pause();
    cmVideo.src = r.src;
    cmVideo.poster = r.poster;
    cmVideo.muted = wasMuted;
    if (cmTitle) cmTitle.textContent = "REEL 0" + (cmIdx + 1) + " — " + r.title;
    if (cmDl) { cmDl.href = r.src; cmDl.setAttribute("download", r.file); }
    if (cmMute) syncSoundBtn(cmMute, cmVideo);
    if (cmStrip) cmStrip.querySelectorAll(".cm-thumb").forEach((t, i) => t.classList.toggle("active", i === cmIdx));
    const p = cmVideo.play();
    if (p && p.catch) {
      p.catch(() => {
        // Autoplay with sound blocked: fall back to muted playback
        cmVideo.muted = true;
        if (cmMute) syncSoundBtn(cmMute, cmVideo);
        cmVideo.play().catch(() => {});
      });
    }
  }
  function openCinema(idx, opener) {
    if (!cm) return;
    cmOpener = opener || null;
    cm.hidden = false;
    document.body.style.overflow = "hidden";
    loadReel(idx, false);
    const closeBtn = document.getElementById("cm-close");
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }
  function closeCinema() {
    if (!cm || cm.hidden) return;
    if (cmVideo) cmVideo.pause();
    cm.hidden = true;
    document.body.style.overflow = "";
    if (cmOpener && cmOpener.focus) cmOpener.focus({ preventScroll: true });
  }
  document.querySelectorAll("[data-open-reel]").forEach(el => {
    el.addEventListener("click", e => {
      e.stopPropagation();
      openCinema(Number(el.getAttribute("data-open-reel")) || 0, el);
    });
  });
  const cmClose = document.getElementById("cm-close");
  const cmCloseBg = document.getElementById("cm-close-bg");
  const cmPrev = document.getElementById("cm-prev");
  const cmNext = document.getElementById("cm-next");
  if (cmClose) cmClose.addEventListener("click", closeCinema);
  if (cmCloseBg) cmCloseBg.addEventListener("click", closeCinema);
  if (cmPrev) cmPrev.addEventListener("click", () => loadReel(cmIdx - 1, true));
  if (cmNext) cmNext.addEventListener("click", () => loadReel(cmIdx + 1, true));
  if (cmMute && cmVideo) {
    cmMute.addEventListener("click", () => {
      cmVideo.muted = !cmVideo.muted;
      syncSoundBtn(cmMute, cmVideo);
    });
    cmVideo.addEventListener("volumechange", () => syncSoundBtn(cmMute, cmVideo));
  }
  document.addEventListener("keydown", e => {
    if (!cm || cm.hidden) return;
    if (e.key === "Escape") closeCinema();
    else if (e.key === "ArrowLeft") loadReel(cmIdx - 1, true);
    else if (e.key === "ArrowRight") loadReel(cmIdx + 1, true);
  });

  // 13. Media Vault hover preview for movie tiles
  if (window.matchMedia("(hover: hover)").matches) {
    document.querySelectorAll(".vault-movie .movie-media").forEach(media => {
      const v = media.querySelector("video");
      if (!v) return;
      media.addEventListener("mouseenter", () => { v.play().catch(() => {}); });
      media.addEventListener("mouseleave", () => { v.pause(); });
    });
  }

  // 14. Media Vault filter tabs: All / Movies / Memes
  const vaultItems = Array.from(document.querySelectorAll(".vault-item"));
  const vaultStatus = document.getElementById("vault-status");
  document.querySelectorAll(".f-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      const f = tab.getAttribute("data-filter") || "all";
      document.querySelectorAll(".f-tab").forEach(t => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      let shown = 0;
      vaultItems.forEach(it => {
        const show = f === "all" || it.getAttribute("data-kind") === f;
        it.classList.toggle("is-hidden", !show);
        if (show) shown++;
      });
      if (vaultStatus) {
        const label = f === "all" ? "ASSETS" : (f === "movie" ? "MOVIES" : "MEMES");
        vaultStatus.textContent = "SHOWING " + shown + " / " + vaultItems.length + " · " + label;
      }
    });
  });
})();
