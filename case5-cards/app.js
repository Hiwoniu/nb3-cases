/* Case 5: 三国水墨重彩 · 3D破框镭射闪卡 交互与光学驱动引擎 (100% 离线原生 JS) */
(function () {
  "use strict";

  const ASSETS = window.NB3_ASSETS || {};
  function assetUrl(key) {
    return ASSETS[key] || ("./assets/" + key);
  }

  // 程序化生成高清离线「双层星尘闪粉」与「东方青海波水波云雷纹」光学纹理（零外部依赖，file:// 零跨域）
  function buildProceduralFoilTextures() {
    const root = document.documentElement.style;

    function makeGlitter(size, count, seedOffset) {
      const c = document.createElement("canvas");
      c.width = size;
      c.height = size;
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, size, size);

      let s = 1337 + seedOffset * 997;
      const rand = () => {
        s = (s * 16807) % 2147483647;
        return (s - 1) / 2147483646;
      };

      const palette = [
        "255,248,210",
        "255,212,118",
        "145,235,255",
        "255,155,220",
        "165,255,215",
        "255,255,255"
      ];

      for (let i = 0; i < count; i++) {
        const x = rand() * size;
        const y = rand() * size;
        const r = 0.7 + rand() * 1.9;
        const col = palette[Math.floor(rand() * palette.length)];
        const alpha = (0.35 + rand() * 0.65).toFixed(2);
        const g = ctx.createRadialGradient(x, y, 0, x, y, r * 2.2);
        g.addColorStop(0, `rgba(${col},${alpha})`);
        g.addColorStop(0.45, `rgba(${col},${(alpha * 0.45).toFixed(2)})`);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, r * 2.2, 0, Math.PI * 2);
        ctx.fill();

        // 12% 概率绘制十字星芒微晶
        if (rand() < 0.12) {
          ctx.strokeStyle = `rgba(255,252,230,${alpha})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(x - r * 2.8, y);
          ctx.lineTo(x + r * 2.8, y);
          ctx.moveTo(x, y - r * 2.8);
          ctx.lineTo(x, y + r * 2.8);
          ctx.stroke();
        }
      }
      return `url("${c.toDataURL("image/png")}")`;
    }

    function makeInkRipplePattern() {
      const size = 160;
      const c = document.createElement("canvas");
      c.width = size;
      c.height = size;
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#06080b";
      ctx.fillRect(0, 0, size, size);

      const drawWaveCluster = (cx, cy) => {
        for (let r = 38; r >= 8; r -= 7.5) {
          ctx.beginPath();
          ctx.arc(cx, cy, r, Math.PI, Math.PI * 2);
          ctx.strokeStyle = r % 15 < 8 ? "rgba(135, 248, 226, 0.34)" : "rgba(245, 206, 120, 0.30)";
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }
      };

      const stepX = 80;
      const stepY = 40;
      for (let row = -1; row <= 5; row++) {
        const offsetX = (row % 2) * (stepX / 2);
        for (let col = -1; col <= 3; col++) {
          drawWaveCluster(col * stepX + offsetX, row * stepY);
        }
      }
      return `url("${c.toDataURL("image/png")}")`;
    }

    root.setProperty("--glitter-tex-a", makeGlitter(220, 420, 1));
    root.setProperty("--glitter-tex-b", makeGlitter(180, 340, 2));
    root.setProperty("--ripple-tex", makeInkRipplePattern());
  }

  // 三张主卡配置（严格对应传说 / 稀有 / 普通三档视觉层级）
  const CARDS = [
    {
      id: "guanyu",
      name: "关羽",
      epithet: "威震华夏 · 青龙破界",
      tier: "legend",
      tierLabel: "传说 · 神威 SSR",
      craftDesc: "传说三重复合：彩虹光栅 + 双层星尘闪粉 + 水波全息",
      stamp: "武聖<br/>神威",
      stats: "武 99<br/>义 100",
      bg: "guanyu_bg.webp",
      frame: "frame_legend.webp",
      popout: "guanyu_popout.webp",
      popoutStyle: "transform: translate(3%, -1%) scale(1.12);",
      poses: [
        { img: "guanyu_pose1.webp", tag: "原图① 静立初阶", title: "关羽 NB3 原图①：静立初阶（2K 国风水墨重彩）" },
        { img: "guanyu_pose2_raw.webp", tag: "变体② 破框纯底", title: "关羽 NB3 变体②：同一人物破框挥斩（#0038FF 色度分层原图）" },
        { img: "guanyu_pose3.webp", tag: "变体③ 夜读春秋", title: "关羽 NB3 变体③：同一人物夜读春秋（五官甲胄高度一致）" }
      ]
    },
    {
      id: "zhaoyun",
      name: "赵云",
      epithet: "长坂银龙 · 七进七出",
      tier: "rare",
      tierLabel: "稀有 · 灵辉 SR",
      craftDesc: "稀有工艺：高饱和彩虹光栅线性衍射 + 错银浮雕流光",
      stamp: "常山<br/>龍膽",
      stats: "武 98<br/>速 99",
      bg: "zhaoyun_bg.webp",
      frame: "frame_rare.webp",
      popout: "zhaoyun_popout.webp",
      popoutStyle: "transform: translate(2%, -1%) scale(1.14);",
      poses: [
        { img: "zhaoyun_pose1.webp", tag: "原图① 常山初阵", title: "赵云 NB3 原图①：银甲持枪初阵（2K 国风水墨重彩）" },
        { img: "zhaoyun_pose2_raw.webp", tag: "变体② 银枪破框", title: "赵云 NB3 变体②：同一人物腾空挺枪疾刺（#0038FF 色度分层原图）" },
        { img: "zhaoyun_bg.webp", tag: "补全③ 长坂风雪", title: "赵云 NB3 变体③：移除人物无痕补全长坂坡烽火飞雪水墨底图" }
      ]
    },
    {
      id: "zhugeliang",
      name: "诸葛亮",
      epithet: "卧龙听风 · 奇门借风",
      tier: "common",
      tierLabel: "普通 · 墨韵 R",
      craftDesc: "雅致工艺：东方青海波水波纹全息干涉 + 宣纸乌木暗纹",
      stamp: "臥龍<br/>奇門",
      stats: "智 100<br/>谋 100",
      bg: "zhugeliang_bg.webp",
      frame: "frame_common.webp",
      popout: "zhugeliang_popout.webp",
      popoutStyle: "transform: translate(1%, -1%) scale(1.10);",
      poses: [
        { img: "zhugeliang_pose1.webp", tag: "原图① 竹林草庐", title: "诸葛亮 NB3 原图①：竹林羽扇纶巾（2K 水墨淡彩国风）" },
        { img: "zhugeliang_pose2_raw.webp", tag: "变体② 借风破框", title: "诸葛亮 NB3 变体②：同一人物挥扇奇门八卦破框（#0038FF 分层原图）" },
        { img: "zhugeliang_bg.webp", tag: "补全③ 奇门竹雾", title: "诸葛亮 NB3 变体③：移除人物无痕补全水墨竹林八卦罗盘底图" }
      ]
    }
  ];

  // DOM 引用
  const stageEl = document.getElementById("stage");
  const deckEl = document.getElementById("cardsDeck");
  const stripEl = document.getElementById("consistencyStrip");
  const breakdownEl = document.getElementById("layerBreakdown");
  const tierChipEl = document.getElementById("arenaTierChip");
  const craftTextEl = document.getElementById("arenaCraftText");
  const valRxEl = document.getElementById("valRx");
  const valRyEl = document.getElementById("valRy");
  const valAngleEl = document.getElementById("valAngle");
  const introBannerEl = document.getElementById("introBanner");
  const introFanEl = document.getElementById("introPosesFan");
  const lightboxEl = document.getElementById("lightbox");
  const lightboxImgEl = document.getElementById("lightboxImg");
  const lightboxCapEl = document.getElementById("lightboxCaption");
  const centerArenaEl = document.getElementById("centerArena");
  const lightOrbEl = document.getElementById("lightGuideOrb");
  const orbRippleEl = lightOrbEl ? lightOrbEl.querySelector(".orb-ripple") : null;

  let activeIdx = 0;
  let isTrioMode = false;
  let isExploded = false;
  let holoMode = "master";
  let autoTourActive = false;
  let pointerInteracting = false;
  let lastManualTime = 0;
  let orbPulseStart = -9999;
  let latestClockMs = 0;

  function triggerOrbPulse() {
    orbPulseStart = latestClockMs;
  }

  // 弹簧物理状态 (目标值与当前阻尼插值)
  const spring = {
    tx: 0, ty: 0,     // 目标 rx, ry (deg)
    rx: 0, ry: 0,     // 当前 rx, ry
    vx: 0, vy: 0,
    mx: 50, my: 50,   // 光标百分比 0..100
    tmx: 50, tmy: 50
  };

  function createCardsDOM() {
    deckEl.innerHTML = "";
    CARDS.forEach((c, idx) => {
      const slot = document.createElement("div");
      slot.className = "card-slot";
      slot.dataset.index = idx;

      const bgSrc = assetUrl(c.bg);
      const frameSrc = assetUrl(c.frame);
      const popSrc = assetUrl(c.popout);

      slot.innerHTML = `
        <div class="holo-card" data-tier="${c.tier}" data-id="${c.id}">
          <div class="card-aura"></div>

          <!-- 底层有界视窗：水墨底图 + 三重镭射全息夹层 -->
          <div class="card-shell">
            <img class="layer-bg" src="${bgSrc}" alt="${c.name}水墨背景" draggable="false" />
            <div class="foil-stack">
              <div class="foil-ripple"></div>
              <div class="foil-rainbow"></div>
              <div class="foil-glitter"></div>
            </div>
          </div>
          <span class="exploded-label lbl-bg">① NB3 水墨补全底图 (Z=-65px)</span>

          <!-- 中层：100% 原创镂空烫金/错银/乌木卡框 + 框体专属镜面流光 -->
          <div class="layer-frame-wrap">
            <img class="layer-frame" src="${frameSrc}" alt="${c.name}原创卡框" draggable="false" />
            <div class="frame-foil-sheen" style="-webkit-mask-image:url('${frameSrc}');mask-image:url('${frameSrc}');"></div>
          </div>
          <span class="exploded-label lbl-frame">② NB3 原创镂空卡框 (Z=+12px)</span>

          <!-- 卡面书法铭牌与篆印 -->
          <div class="card-meta-plaque">
            <div class="hero-name-group">
              <span class="hero-name">${c.name}</span>
              <span class="hero-epithet">${c.epithet}</span>
            </div>
            <div class="hero-seal-box">
              <div class="hero-stats">${c.stats}</div>
              <div class="card-stamp">${c.stamp}</div>
            </div>
          </div>

          <!-- 顶层：真透明底悬空破框武将 (overflow: visible 刀枪羽扇越界出框！) -->
          <div class="layer-popout-wrap">
            <img class="layer-popout" src="${popSrc}" style="${c.popoutStyle}" alt="${c.name}破框立绘" draggable="false" />
            <div class="popout-rim-glint" style="${c.popoutStyle}-webkit-mask-image:url('${popSrc}');mask-image:url('${popSrc}');"></div>
          </div>
          <span class="exploded-label lbl-char">③ NB3 透明破框人物 (Z=+96px)</span>
        </div>
      `;

      slot.addEventListener("click", () => {
        if (!isTrioMode && Number(slot.dataset.index) !== activeIdx) {
          selectHero(Number(slot.dataset.index));
        }
      });

      deckEl.appendChild(slot);
    });
  }

  function updateSidePanels() {
    const c = CARDS[activeIdx];
    stageEl.dataset.rarity = isTrioMode ? "legend" : c.tier;
    updateCraftDescription();

    // 更新一致性缩略图栏
    stripEl.innerHTML = c.poses.map((p, i) => `
      <div class="pose-thumb ${i === 1 ? "active" : ""}" data-src="${assetUrl(p.img)}" data-title="${p.title}">
        <img src="${assetUrl(p.img)}" alt="${p.tag}" />
        <span class="pose-tag">${p.tag}</span>
      </div>
    `).join("");

    stripEl.querySelectorAll(".pose-thumb").forEach((el) => {
      el.addEventListener("click", () => {
        lightboxImgEl.src = el.dataset.src;
        lightboxCapEl.textContent = el.dataset.title;
        lightboxEl.classList.add("open");
      });
    });

    // 更新三层结构芯片
    breakdownEl.innerHTML = `
      <div class="layer-row">
        <div class="layer-preview-chip"><img src="${assetUrl(c.popout)}" alt="破框人物层" /></div>
        <span>破框武将透明层</span>
        <span class="layer-z">Z +44px</span>
      </div>
      <div class="layer-row">
        <div class="layer-preview-chip"><img src="${assetUrl(c.frame)}" alt="原创卡框层" /></div>
        <span>原创金属镂空框</span>
        <span class="layer-z">Z +6px</span>
      </div>
      <div class="layer-row">
        <div class="layer-preview-chip"><img src="${assetUrl(c.bg)}" alt="水墨底图层" /></div>
        <span>水墨无痕补全底</span>
        <span class="layer-z">Z -26px</span>
      </div>
    `;
  }

  function updateCraftDescription() {
    if (isTrioMode) {
      tierChipEl.dataset.tier = "legend";
      tierChipEl.textContent = "三档同台 · SSR / SR / R";
      craftTextEl.textContent = "传说三重复合 · 稀有彩虹光栅 · 普通青海波水波纹";
      return;
    }
    const c = CARDS[activeIdx];
    tierChipEl.dataset.tier = c.tier;
    tierChipEl.textContent = c.tierLabel;
    const modeNames = {
      master: c.craftDesc,
      rainbow: "单选检视 ①：彩虹光栅（高饱和线性衍射光谱 + 微米拉丝）",
      glitter: "单选检视 ②：璀璨闪粉（双层反向视差星尘微晶高频爆闪）",
      ripple: "单选检视 ③：水波纹镭射（东方青海波水墨涟漪全息干涉）"
    };
    craftTextEl.textContent = modeNames[holoMode] || c.craftDesc;
  }

  function layoutDeckSlots() {
    const slots = deckEl.querySelectorAll(".card-slot");
    deckEl.classList.toggle("mode-trio", isTrioMode);
    deckEl.classList.toggle("mode-focus", !isTrioMode);

    slots.forEach((slot, i) => {
      slot.classList.remove("is-active", "is-prev", "is-next");
      if (!isTrioMode) {
        if (i === activeIdx) slot.classList.add("is-active");
        else if (i === (activeIdx + 2) % 3) slot.classList.add("is-prev");
        else slot.classList.add("is-next");
      }
    });

    document.querySelectorAll(".hero-tab").forEach((tab, i) => {
      tab.classList.toggle("active", i === activeIdx);
    });
  }

  function selectHero(idx) {
    activeIdx = ((idx % CARDS.length) + CARDS.length) % CARDS.length;
    layoutDeckSlots();
    updateSidePanels();
    // 切换时给一个优雅的迎光脉冲倾角与指示光圈涟漪
    spring.vy += 2.6;
    triggerOrbPulse();
  }

  function setHoloMode(mode) {
    holoMode = mode;
    stageEl.dataset.holo = mode;
    document.querySelectorAll(".holo-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.mode === mode);
    });
    updateCraftDescription();
  }

  function toggleExploded(forceVal) {
    isExploded = typeof forceVal === "boolean" ? forceVal : !isExploded;
    stageEl.classList.toggle("exploded", isExploded);
    document.getElementById("btnExplode").classList.toggle("active", isExploded);
    triggerOrbPulse();
  }

  function toggleTrioView(forceVal) {
    isTrioMode = typeof forceVal === "boolean" ? forceVal : !isTrioMode;
    document.getElementById("btnTrioView").classList.toggle("active", isTrioMode);
    layoutDeckSlots();
    updateCraftDescription();
    triggerOrbPulse();
  }

  // 绑定指针倾斜与左右滑动手势
  let dragStartX = null;
  window.addEventListener("pointermove", (e) => {
    if (autoTourActive) return;
    lastManualTime = performance.now();
    pointerInteracting = true;
    const nx = (e.clientX / window.innerWidth) * 2 - 1;   // -1 .. 1
    const ny = (e.clientY / window.innerHeight) * 2 - 1;  // -1 .. 1
    spring.tx = Math.max(-23, Math.min(23, -ny * 21));
    spring.ty = Math.max(-25, Math.min(25, nx * 24));
    spring.tmx = Math.max(4, Math.min(96, ((nx + 1) * 0.5) * 100));
    spring.tmy = Math.max(4, Math.min(96, ((ny + 1) * 0.5) * 100));
  });

  window.addEventListener("pointerleave", () => {
    pointerInteracting = false;
  });

  deckEl.addEventListener("pointerdown", (e) => {
    dragStartX = e.clientX;
  });
  window.addEventListener("pointerup", (e) => {
    if (dragStartX !== null) {
      const dx = e.clientX - dragStartX;
      if (Math.abs(dx) > 65 && !isTrioMode) {
        autoTourActive = false;
        document.getElementById("btnAutoTour").classList.remove("active");
        selectHero(activeIdx + (dx < 0 ? 1 : -1));
      }
      dragStartX = null;
    }
  });

  // 手机陀螺仪支持
  window.addEventListener("deviceorientation", (e) => {
    if (autoTourActive || e.gamma === null || e.beta === null) return;
    lastManualTime = performance.now();
    const gx = Math.max(-30, Math.min(30, e.gamma)) / 30;
    const by = Math.max(-30, Math.min(30, e.beta - 42)) / 30;
    spring.ty = gx * 23;
    spring.tx = -by * 20;
    spring.tmx = 50 + gx * 44;
    spring.tmy = 50 + by * 44;
  });

  // 键盘左右切换与空格 3D 炸开分层
  window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
      autoTourActive = false;
      selectHero(activeIdx + 1);
    } else if (e.key === "ArrowLeft") {
      autoTourActive = false;
      selectHero(activeIdx - 1);
    } else if (e.key === " ") {
      e.preventDefault();
      toggleExploded();
    } else if (e.key === "Escape") {
      lightboxEl.classList.remove("open");
    }
  });

  // UI 按钮事件
  document.querySelectorAll(".hero-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      autoTourActive = false;
      document.getElementById("btnAutoTour").classList.remove("active");
      if (isTrioMode) toggleTrioView(false);
      selectHero(Number(btn.dataset.index));
    });
  });

  document.querySelectorAll(".holo-btn").forEach((btn) => {
    btn.addEventListener("click", () => setHoloMode(btn.dataset.mode));
  });

  document.getElementById("btnExplode").addEventListener("click", () => toggleExploded());
  document.getElementById("btnTrioView").addEventListener("click", () => toggleTrioView());
  document.getElementById("btnReplayIntro").addEventListener("click", () => runOpeningSequence());
  document.getElementById("btnAutoTour").addEventListener("click", () => {
    if (autoTourActive) {
      autoTourActive = false;
      document.getElementById("btnAutoTour").classList.remove("active");
    } else {
      startAutoplayDirector();
    }
  });
  lightboxEl.addEventListener("click", () => lightboxEl.classList.remove("open"));

  // 前 2.2 秒高燃开场钩子：NB3 三姿态原图扇形对比 → 三层 3D 拆解悬浮 → 叠合破框闪卡！
  let introTimers = [];
  function clearIntroTimers() {
    introTimers.forEach((t) => clearTimeout(t));
    introTimers = [];
  }

  function runOpeningSequence() {
    clearIntroTimers();
    selectHero(0);
    toggleTrioView(false);

    document.getElementById("fanImg1").src = assetUrl("guanyu_pose1.webp");
    document.getElementById("fanImg2").src = assetUrl("guanyu_pose2_raw.webp");
    document.getElementById("fanImg3").src = assetUrl("guanyu_pose3.webp");

    introBannerEl.textContent = "Nano Banana 3 · 同一人物多姿态风格一致（2K 原图）";
    introBannerEl.classList.add("visible");
    introFanEl.classList.add("visible");
    toggleExploded(true);

    // 1.05s: 原图扇形退场，露出 3D 三层悬浮拆解态（水墨底 + 原创烫金框 + 透明破框关羽）
    introTimers.push(setTimeout(() => {
      introFanEl.classList.remove("visible");
      introBannerEl.textContent = "NB3 三层独立素材 · 水墨补全底 + 原创鎏金框 + 透明破框武将";
    }, 1050));

    // 2.15s: 三层铿然合拢为完整破框镭射闪卡，爆发第一道全息扫光！
    introTimers.push(setTimeout(() => {
      toggleExploded(false);
      spring.vy = 4.2;
      spring.vx = -2.4;
      introBannerEl.textContent = "破框而出 · 63:88 实时 3D 视差与三重镭射反光";
    }, 2150));

    introTimers.push(setTimeout(() => {
      introBannerEl.classList.remove("visible");
    }, 3900));
  }

  // ?autoplay=1 18.5 秒完整导演巡礼剧本（专为 60fps 横竖双版录屏打造）
  let tourStartTime = 0;
  function startAutoplayDirector() {
    autoTourActive = true;
    tourStartTime = performance.now();
    document.getElementById("btnAutoTour").classList.add("active");
    setHoloMode("master");
    runOpeningSequence();
  }

  function sampleDirectorTimeline(elapsedSec) {
    // 驱动平滑大角度 8 字李萨如倾角曲线，让彩虹光栅、星尘闪粉与破框阴影极具冲击力
    const t = elapsedSec;
    const waveX = Math.sin(t * 2.35) * 18.5 + Math.cos(t * 1.15) * 3.5;
    const waveY = Math.cos(t * 1.85) * 22.5;
    spring.tx = waveX;
    spring.ty = waveY;
    spring.tmx = 50 + (waveY / 24) * 44;
    spring.tmy = 50 - (waveX / 22) * 44;

    if (t >= 2.3 && t < 5.3) {
      if (activeIdx !== 0) selectHero(0);
      if (holoMode !== "master") setHoloMode("master");
      if (isExploded) toggleExploded(false);
    } else if (t >= 5.3 && t < 6.6) {
      // 传说档关羽展示双层璀璨闪粉 + 短暂 3D 分层透视
      if (holoMode !== "glitter") setHoloMode("glitter");
      if (!isExploded && t < 6.35) toggleExploded(true);
      if (isExploded && t >= 6.35) toggleExploded(false);
    } else if (t >= 6.6 && t < 11.2) {
      // 7s 切入稀有档·赵云，重点展示彩虹光栅 + 银枪白披风破框
      if (isExploded) toggleExploded(false);
      if (activeIdx !== 1) {
        selectHero(1);
        introBannerEl.textContent = "稀有档 · 赵云《长坂银龙》｜彩虹光栅衍射 × 银枪破框";
        introBannerEl.classList.add("visible");
      }
      if (holoMode !== "rainbow") setHoloMode("rainbow");
      if (t > 8.6) introBannerEl.classList.remove("visible");
    } else if (t >= 11.2 && t < 15.3) {
      // 11.2s 切入普通档·诸葛亮，重点展示东方水波纹镭射 + 羽扇八卦破框
      if (activeIdx !== 2) {
        selectHero(2);
        introBannerEl.textContent = "普通档 · 诸葛亮《卧龙听风》｜东方水波纹全息 × 羽扇出框";
        introBannerEl.classList.add("visible");
      }
      if (holoMode !== "ripple") setHoloMode("ripple");
      if (t > 13.2) introBannerEl.classList.remove("visible");
    } else if (t >= 15.3 && t < 19.2) {
      // 15.3s 三杰并列全景巡礼，传说 / 稀有 / 普通三档层级同台闪耀
      if (!isTrioMode) {
        setHoloMode("master");
        toggleTrioView(true);
        introBannerEl.textContent = "传说 / 稀有 / 普通三档同台 · 全套素材由 Nano Banana 3 生成";
        introBannerEl.classList.add("visible");
      }
    } else if (t >= 19.2) {
      // 循环无缝衔接
      introBannerEl.classList.remove("visible");
      tourStartTime = performance.now();
      runOpeningSequence();
    }
  }

  // 60fps 主物理与光学着色循环
  function tick(now) {
    latestClockMs = now;
    if (autoTourActive) {
      sampleDirectorTimeline((now - tourStartTime) / 1000);
    } else if (!pointerInteracting && now - lastManualTime > 1600) {
      // 闲置时优雅微幅呼吸摆动，让闪卡始终鲜活灵动
      const idleT = now * 0.0012;
      spring.tx = Math.sin(idleT * 1.3) * 8.5;
      spring.ty = Math.cos(idleT * 0.95) * 12.5;
      spring.tmx = 50 + (spring.ty / 24) * 36;
      spring.tmy = 50 - (spring.tx / 22) * 36;
    }

    // 二阶弹簧阻尼积分
    const k = 0.12;
    const damp = 0.78;
    spring.vx = (spring.vx + (spring.tx - spring.rx) * k) * damp;
    spring.vy = (spring.vy + (spring.ty - spring.ry) * k) * damp;
    spring.rx += spring.vx;
    spring.ry += spring.vy;
    spring.mx += (spring.tmx - spring.mx) * 0.16;
    spring.my += (spring.tmy - spring.my) * 0.16;

    const hyp = Math.min(1, Math.hypot(spring.mx - 50, spring.my - 50) / 50);
    const angle = (Math.atan2(spring.my - 50, spring.mx - 50) * 180) / Math.PI + 135;
    const posx = 50 + (spring.mx - 50) * 1.45;
    const posy = 50 + (spring.my - 50) * 1.45;
    const opacityBoost = (0.48 + hyp * 0.62).toFixed(3);

    const cards = deckEl.querySelectorAll(".holo-card");
    cards.forEach((card, idx) => {
      // 三杰并列模式下给每张卡一点相位差，流光从左至右波浪扫过
      const phaseOffset = isTrioMode ? (idx - 1) * 12 : 0;
      const cRx = spring.rx;
      const cRy = spring.ry + (isTrioMode ? (idx - 1) * -4 : 0);
      card.style.setProperty("--rx", `${cRx.toFixed(2)}deg`);
      card.style.setProperty("--ry", `${cRy.toFixed(2)}deg`);
      card.style.setProperty("--rxn", cRx.toFixed(2));
      card.style.setProperty("--ryn", cRy.toFixed(2));
      card.style.setProperty("--mx", `${Math.max(2, Math.min(98, spring.mx + phaseOffset)).toFixed(1)}%`);
      card.style.setProperty("--my", `${spring.my.toFixed(1)}%`);
      card.style.setProperty("--posx", `${(posx + phaseOffset).toFixed(1)}%`);
      card.style.setProperty("--posy", `${posy.toFixed(1)}%`);
      card.style.setProperty("--angle", `${(angle + phaseOffset * 1.5).toFixed(1)}deg`);
      card.style.setProperty("--hyp", hyp.toFixed(3));
      card.style.setProperty("--o", opacityBoost);
    });

    valRxEl.textContent = `${spring.rx.toFixed(1)}°`;
    valRyEl.textContent = `${spring.ry.toFixed(1)}°`;
    valAngleEl.textContent = `${Math.round((angle + 360) % 360)}°`;

    // 更新柔和鎏金受光牵引指示圈位置与呼吸涟漪（纯圆环无箭头）
    if (lightOrbEl && centerArenaEl) {
      const fanOpen = introFanEl.classList.contains("visible");
      const lbOpen = lightboxEl.classList.contains("open");
      if (fanOpen || lbOpen || isExploded) {
        lightOrbEl.style.opacity = "0";
      } else {
        const targetEl = isTrioMode
          ? deckEl
          : (deckEl.querySelector(".card-slot.is-active") || deckEl);
        const tRect = targetEl.getBoundingClientRect();
        if (tRect.width > 0) {
          // 沿卡牌受光区外围柔和轨迹游走，固定在视口顶层绝对不被 CSS3D 深度裁剪
          const ox = tRect.left + tRect.width * (spring.mx / 100);
          const oy = tRect.top + tRect.height * (spring.my / 100);
          const breath = 1 + Math.sin(now * 0.0052) * 0.08;
          lightOrbEl.style.transform = `translate3d(${ox.toFixed(1)}px, ${oy.toFixed(1)}px, 0px) translate(-50%, -50%) scale(${breath.toFixed(3)})`;
          lightOrbEl.style.opacity = "0.86";
        }
        if (orbRippleEl) {
          const pulseElapsed = (now - orbPulseStart) / 680;
          if (pulseElapsed >= 0 && pulseElapsed <= 1) {
            const sc = 0.85 + pulseElapsed * 1.45;
            const op = (1 - pulseElapsed) * 0.85;
            orbRippleEl.style.transform = `scale(${sc.toFixed(3)})`;
            orbRippleEl.style.opacity = op.toFixed(3);
          } else {
            const idleRipple = 1 + ((now * 0.0009) % 1) * 0.65;
            const idleOp = (1 - ((now * 0.0009) % 1)) * 0.36;
            orbRippleEl.style.transform = `scale(${idleRipple.toFixed(3)})`;
            orbRippleEl.style.opacity = idleOp.toFixed(3);
          }
        }
      }
    }

    requestAnimationFrame(tick);
  }

  // 初始化启动
  buildProceduralFoilTextures();
  createCardsDOM();
  selectHero(0);

  const params = new URLSearchParams(window.location.search);
  if (params.get("autoplay") === "1") {
    startAutoplayDirector();
  } else {
    runOpeningSequence();
  }
  requestAnimationFrame(tick);
})();
