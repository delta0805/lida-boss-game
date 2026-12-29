// 《李总，按您说的办了》前端 UI 控制器与防连点状态锁
(function (root) {
  'use strict';

  const DATA = root.GAME_DATA;
  const ENGINE = root.GAME_ENGINE;
  const SVG = root.SVG_ASSETS;
  const AUDIO = root.COMIC_AUDIO;
  const POSTER = root.POSTER_MAKER;

  const SNAPSHOT_KEY = 'lida_boss_snapshot_v2';

  let state = null;
  let actionLocked = false;
  let posterDataUrl = null;
  let posterBusy = false;
  let toastTimer = null;

  const el = {};

  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function saveSnapshot() {
    try {
      localStorage.setItem(SNAPSHOT_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function loadSnapshot() {
    try {
      const raw = localStorage.getItem(SNAPSHOT_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.version === 2 && parsed.orderIndex >= 1 && parsed.orderIndex <= 11) {
        return parsed;
      }
    } catch (e) {}
    return null;
  }

  function clearSnapshot() {
    try {
      localStorage.removeItem(SNAPSHOT_KEY);
    } catch (e) {}
  }

  function showToast(msg) {
    let node = document.querySelector('.toast-tip');
    if (!node) {
      node = document.createElement('div');
      node.className = 'toast-tip';
      el.app.appendChild(node);
    }
    node.textContent = msg;
    node.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => node.classList.add('hidden'), 1800);
  }

  function spawnFloatMoney(delta) {
    if (!delta) return;
    const span = document.createElement('span');
    span.className = 'float-num' + (delta < 0 ? ' is-minus' : '');
    span.textContent = (delta > 0 ? '+' : '') + delta + '万';
    el.moneyFloatLayer.appendChild(span);
    setTimeout(() => span.remove(), 920);
  }

  function withLock(fn) {
    if (actionLocked) return;
    actionLocked = true;
    AUDIO.unlock();
    try {
      fn();
    } finally {
      setTimeout(() => {
        actionLocked = false;
      }, 110);
    }
  }

  function renderHUD(triggerFloorAnim) {
    el.hudOrder.textContent = '第 ' + String(state.orderIndex).padStart(2, '0') + '/11 单';
    el.hudMoney.textContent = '账上 ' + state.money + '万';
    el.hudMoney.classList.toggle('is-negative', state.money < 0);
    el.hudFloor.textContent = state.floorLevel + 'F';
    el.btnMute.textContent = AUDIO.muted ? '🔇' : '🔊';

    const flObj = DATA.FLOOR_THRESHOLDS[state.floorLevel - 1];
    if (el.towerImg.getAttribute('data-lv') !== String(state.floorLevel)) {
      el.towerImg.src = flObj.img;
      el.towerImg.setAttribute('data-lv', String(state.floorLevel));
    }

    const goldSign = state.floorGoldSign[state.floorLevel];
    const sideSign = state.floorSigns[state.floorLevel][0] || '';
    el.floorTag.textContent = state.floorLevel + 'F';
    el.signMain.textContent = goldSign || sideSign || flObj.defaultName;
    el.signRibbon.classList.toggle('is-gold', Boolean(goldSign));

    if (goldSign && sideSign) {
      el.signSide.textContent = '副牌：' + sideSign;
      el.signSide.classList.remove('hidden');
    } else if (!goldSign && state.floorSigns[state.floorLevel][1]) {
      el.signSide.textContent = '副牌：' + state.floorSigns[state.floorLevel][1];
      el.signSide.classList.remove('hidden');
    } else {
      el.signSide.classList.add('hidden');
    }

    if (triggerFloorAnim) {
      el.towerViewport.classList.remove('is-upgrading');
      void el.towerViewport.offsetWidth;
      el.towerViewport.classList.add('is-upgrading');
      AUDIO.playFloorUp();
    }

    // 老板铃显隐：E01 不出现，E02 起登场；E11 审计期间隐藏
    const showBell = state.orderIndex >= 2 && state.orderIndex <= 10 && !state.lastCallClosed && state.phase !== 'ENDING';
    el.btnBell.classList.toggle('hidden', !showBell);
    if (showBell) {
      const usable = ENGINE.canUseBell(state);
      el.bellIconWrap.innerHTML = SVG.getBellSvg(!usable);
      el.bellBadge.textContent = String(state.bellLeft);
      el.btnBell.classList.toggle('is-used', !usable);
      el.btnBell.classList.toggle('is-pulse', usable && (state.orderIndex === 2 || state.orderIndex >= 8));
    }
  }

  function renderAssignPhase() {
    const view = ENGINE.resolveOrderView(state);
    const linesHtml = [];
    if (view.bellIntro && !state.bellUsedInOrder[2] && state.bellLeft === 2) {
      linesHtml.push(`<p class="bubble-line is-quip">🔔 ${escapeHtml(view.bellIntro)}</p>`);
    }
    if (view.extraNote) {
      linesHtml.push(`<p class="bubble-line is-note">★ ${escapeHtml(view.extraNote)}</p>`);
    }
    view.brief.forEach((ln) => {
      linesHtml.push(`<p class="bubble-line">${escapeHtml(ln)}</p>`);
    });

    const isGold = view.isGold;
    el.deskCard.className = 'desk-card';
    el.deskCard.innerHTML = `
      <div class="card-head">
        <span class="order-tag ${isGold ? 'is-gold' : ''}">${escapeHtml(view.tag)}</span>
        <span class="order-title">${escapeHtml(view.title)}</span>
      </div>
      <div class="desk-body-row">
        <div class="desk-lines">${linesHtml.join('')}</div>
        <div class="prop-box">${SVG.getProp(view.propKey)}</div>
      </div>
      <div class="prompt-cue">
        <span>👇 派谁去办？</span>
        ${state.money < 0 ? '<span>财务已读不回</span>' : ''}
      </div>
    `;

    el.decisionZone.innerHTML = `
      <div class="emp-grid">
        ${view.employeeCards.map((c) => {
          const nameHtml = c.strikePrefix
            ? `<s>${escapeHtml(c.strikePrefix)}</s>${escapeHtml(c.displayTail)}`
            : escapeHtml(c.cardTitle);
          const debtHtml = c.debtQuote
            ? `<div class="emp-debt-pill" title="${escapeHtml(c.debtQuote)}">债:${escapeHtml(c.debtQuote.slice(0, 7))}…</div>`
            : (view.order.isPieAudit && view.variant === 'hasDebt' ? `<div class="emp-debt-pill">无债·吃瓜</div>` : '');
          return `
            <button class="emp-card" type="button" data-emp="${c.empId}">
              <div class="emp-avatar-wrap">
                <img class="emp-avatar" src="${c.img}" alt="${escapeHtml(c.cardTitle)}" draggable="false" />
                ${SVG.getMoodSticker(c.empId, c.mood)}
              </div>
              <div class="emp-name">${nameHtml}</div>
              <div class="emp-preview">${escapeHtml(c.preview)}</div>
              ${debtHtml}
            </button>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderStampPhase() {
    const view = ENGINE.resolveOrderView(state);
    const asgn = state.currentAssignment;
    const emp = DATA.EMPLOYEES[asgn.empId];
    const linesHtml = [];

    if (asgn.debtQuote) {
      linesHtml.push(`<p class="bubble-line is-highlight">📜 老板原话：「${escapeHtml(asgn.debtQuote)}」（待付 6 万）</p>`);
    }
    asgn.introLines.forEach((ln) => {
      linesHtml.push(`<p class="bubble-line is-quip">${escapeHtml(ln)}</p>`);
    });
    asgn.resultLines.forEach((ln) => {
      linesHtml.push(`<p class="bubble-line">${escapeHtml(ln)}</p>`);
    });

    el.deskCard.className = 'desk-card';
    el.deskCard.innerHTML = `
      <div class="actor-chip">
        <img class="actor-mini-img" src="${emp.img}" alt="${escapeHtml(emp.name)}" />
        <span class="order-tag is-blue">${escapeHtml(emp.name)}已交差</span>
        <span class="order-title">${escapeHtml(view.title)}</span>
      </div>
      <div class="desk-lines">${linesHtml.join('')}</div>
      <div class="prompt-cue"><span>👇 李总请砸章评判：</span></div>
    `;

    const st = asgn.stamps;
    const thirdCls = st.third.type === 'gold' ? 'is-gold' : 'is-pie';
    el.decisionZone.innerHTML = `
      <div class="stamp-grid">
        <button class="stamp-btn is-green" type="button" data-stamp="green">
          <div class="stamp-seal">${escapeHtml(st.green.label)}</div>
          <div class="stamp-preview">${escapeHtml(st.green.preview)}</div>
          <div class="stamp-money">+${st.green.income}万</div>
          <div class="stamp-cost">${escapeHtml(st.green.costTag)}</div>
        </button>
        <button class="stamp-btn is-red" type="button" data-stamp="red">
          <div class="stamp-seal">${escapeHtml(st.red.label)}</div>
          <div class="stamp-preview">${escapeHtml(st.red.preview)}</div>
          <div class="stamp-money">+${st.red.income}万</div>
          <div class="stamp-cost">${escapeHtml(st.red.costTag)}</div>
        </button>
        <button class="stamp-btn ${thirdCls}" type="button" data-stamp="${st.third.type}">
          <div class="stamp-seal">${escapeHtml(st.third.label)}</div>
          <div class="stamp-preview">${escapeHtml(st.third.preview)}</div>
          <div class="stamp-money">+${st.third.income}万</div>
          <div class="stamp-cost">${escapeHtml(st.third.costTag)}</div>
        </button>
      </div>
    `;
  }

  function renderFeedbackPhase() {
    const c = state.lastCommit;
    const emp = DATA.EMPLOYEES[c.empId];
    const markMap = {
      green: { cls: 'is-green', text: '就这么办' },
      red: { cls: '', text: '给我重做' },
      pie: { cls: 'is-gold', text: '画大饼' },
      gold: { cls: 'is-gold', text: '李总特批' }
    };
    const mk = markMap[c.stampType] || markMap.green;

    const blocks = [];
    if (c.coda && c.coda.useMassageArt) {
      blocks.push(`<img class="inline-scene-img" src="assets/massage.jpg" alt="按肩彩蛋" />`);
    }
    c.feedbackLines.forEach((ln) => {
      blocks.push(`<p class="bubble-line">${escapeHtml(ln)}</p>`);
    });
    if (c.debtPaidNotes && c.debtPaidNotes.length) {
      c.debtPaidNotes.forEach((n) => {
        blocks.push(`<p class="bubble-line is-highlight">💸 ${escapeHtml(n)}</p>`);
      });
    }
    if (c.retaliationEvent) {
      blocks.push(`
        <div class="sub-banner is-retal">
          <div class="sub-banner-title">💥 ${escapeHtml(c.retaliationEvent.title)}</div>
          ${c.retaliationEvent.lines.map((l) => `<div>${escapeHtml(l)}</div>`).join('')}
        </div>
      `);
    }
    if (c.floorUp) {
      blocks.push(`
        <div class="sub-banner is-floor">
          <div class="sub-banner-title">🏗️ 自动盖楼！升级至 ${c.floorUp.to}F · ${escapeHtml(c.floorUp.name)}</div>
          <div>${escapeHtml(c.floorUp.line).replace(/\n/g, '<br/>')}</div>
        </div>
      `);
    }
    if (c.coda) {
      blocks.push(`
        <div class="sub-banner">
          <div class="sub-banner-title">🎬 终局收尾 · ${escapeHtml(c.coda.title)}</div>
          ${c.coda.lines.map((l) => `<div>${escapeHtml(l)}</div>`).join('')}
        </div>
      `);
    }

    el.deskCard.className = 'desk-card is-shaking';
    el.deskCard.innerHTML = `
      <span class="stamp-mark ${mk.cls}">${mk.text}</span>
      <div class="actor-chip">
        <img class="actor-mini-img" src="${emp.img}" alt="${escapeHtml(emp.name)}" />
        <span class="order-tag ${c.isGoldSign ? 'is-gold' : ''}">本单 +${c.income}万${c.debtDeducted ? (' / 还债 -' + c.debtDeducted + '万') : ''}</span>
      </div>
      <div class="desk-lines">${blocks.join('')}</div>
    `;

    const nextText = state.orderIndex < 10
      ? '下一单 →'
      : (state.orderIndex === 10 ? '继续 → 投资人快到了' : '查看我的董事长鉴定报告 →');
    el.decisionZone.innerHTML = `
      <div class="cta-row">
        <button class="big-btn ${state.orderIndex === 11 ? 'is-gold' : ''}" type="button" id="btnNextOrder">${nextText}</button>
      </div>
    `;
  }

  function renderLastCallPhase() {
    el.deskCard.className = 'desk-card';
    const hasBell = state.bellLeft > 0;
    el.deskCard.innerHTML = `
      <div class="card-head">
        <span class="order-tag is-gold">终局前 · 最后叫人</span>
        <span class="order-title">投资人正在上楼</span>
      </div>
      <div class="desk-body-row">
        <div class="desk-lines">
          <p class="bubble-line">电梯已经过了四楼，神秘投资人马上进门。</p>
          <p class="bubble-line is-quip">${hasBell
            ? '李二把黄铜铃往桌中间推了推：「还剩 ' + state.bellLeft + ' 次使唤机会，趁人没进来要不要再按一下？」'
            : '李二松了口气：「铃铛次数全用完了，这下能谈正事了吧？」'}</p>
        </div>
        <div class="prop-box">${SVG.getProp('ipoBell')}</div>
      </div>
    `;

    el.decisionZone.innerHTML = `
      <div class="cta-row">
        ${hasBell ? `<button class="big-btn is-gold" type="button" id="btnLastCallBell">🔔 再使唤一下 (剩${state.bellLeft}次)</button>` : ''}
        <button class="big-btn" type="button" id="btnEnterAudit">请投资人进来 →</button>
      </div>
    `;
  }

  function renderAuditOfferPhase() {
    const motherBonus = state.flags.E01_MOTHER
      ? '<p class="bubble-line is-highlight">保洁：「对，首富他妈。你们那集我看过了。」</p>'
      : '';
    el.deskCard.className = 'desk-card';
    el.deskCard.innerHTML = `
      <div class="card-head">
        <span class="order-tag is-gold">第 11 单 · 第一拍</span>
        <span class="order-title">神秘投资人上门</span>
      </div>
      <div class="desk-body-row">
        <div class="desk-lines">
          <p class="bubble-line">电梯门开了。第一单的保洁戴着黄手套提着拖把走进来，把一张黑卡拍在桌上。</p>
          <p class="bubble-line">「我儿子想给你们李大集团投点钱。」</p>
          ${motherBonus}
          <p class="bubble-line is-highlight">她拿拖把杆点了点协议：「公司我入股。那个会按摩的，跟我走。」</p>
        </div>
        <div class="prop-box">${SVG.getProp('blackCard')}</div>
      </div>
    `;
    el.decisionZone.innerHTML = `
      <div class="cta-row">
        <button class="big-btn" type="button" id="btnAuditNext">听她翻旧账 →</button>
      </div>
    `;
  }

  function renderAuditEvidencePhase() {
    const ev = ENGINE.getE11Evidence(state);
    el.deskCard.className = 'desk-card';
    el.deskCard.innerHTML = `
      <div class="card-head">
        <span class="order-tag">第 11 单 · 第二拍</span>
        <span class="order-title">投资人翻旧账</span>
      </div>
      <div class="desk-lines">
        <p class="bubble-line">投资人随手翻开集团账本，挑出了最离谱的一页：</p>
        <p class="bubble-line is-highlight">${escapeHtml(ev.line)}</p>
        ${ev.quoteBox ? `<p class="bubble-line is-quip">📜 老板原话：「${escapeHtml(ev.quoteBox)}」</p>` : ''}
        ${ev.openDebtCount > 0 ? `<p class="bubble-line is-note">💸 终局账单提示：剩余未结承诺 ${ev.openDebtCount} 笔，本单结算扣 ${ev.openDebtSum} 万。</p>` : ''}
        <p class="bubble-line is-quip">角落举牌｜${escapeHtml(ev.plaqueEmp)}：${escapeHtml(ev.plaqueText)}</p>
      </div>
    `;
    el.decisionZone.innerHTML = `
      <div class="cta-row">
        <button class="big-btn is-gold" type="button" id="btnAuditNext">进入终局拍板：李二卖不卖 →</button>
      </div>
    `;
  }

  function renderEndingScreen() {
    const p = state.posterData;
    const heroImg = p.useMassageArt ? 'assets/massage.jpg' : 'assets/boss.jpg';
    el.endingOverlay.classList.remove('hidden');
    el.endingOverlay.scrollTop = 0;

    el.endingOverlay.innerHTML = `
      <div class="ending-hero-card">
        <span class="ending-kicker">李大集团 · 董事长年度鉴定</span>
        <h1 class="ending-title">${escapeHtml(p.title)}</h1>
        <p class="ending-sub">${escapeHtml(p.subtitle)}</p>
        <img class="ending-art" src="${heroImg}" alt="结局主视觉" />
        <div class="ending-scene">${escapeHtml(p.sceneText)}</div>
        <div class="stat-strip">
          <div class="stat-cell"><span>最终楼层</span><strong>${p.floorLevel}F 总部</strong></div>
          <div class="stat-cell"><span>累计收入</span><strong>${p.turnover}万</strong></div>
          <div class="stat-cell"><span>最终余额</span><strong>${p.money}万</strong></div>
        </div>
      </div>

      <div class="reviews-box">
        <div class="order-title">📢 员工匿名锐评</div>
        ${['li2', 'li3', 'li4'].map((id) => {
          const rev = p.reviews[id];
          const emp = DATA.EMPLOYEES[id];
          return `
            <div class="review-row">
              <img src="${emp.img}" alt="${escapeHtml(rev.label)}" />
              <div>
                <small>${escapeHtml(rev.label)}</small>
                <p>${escapeHtml(rev.text)}</p>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <div id="posterSlot"></div>

      <div class="cta-row">
        <button class="big-btn is-gold" type="button" id="btnMakePoster">📸 生成微信晒图海报</button>
        <button class="big-btn is-secondary" type="button" id="btnRestart">再开一家公司</button>
      </div>
    `;
  }

  async function handleGeneratePoster() {
    if (posterBusy) return;
    posterBusy = true;
    const slot = $('posterSlot');
    const btn = $('btnMakePoster');
    if (btn) btn.textContent = '海报合成中…';
    try {
      if (!posterDataUrl) {
        posterDataUrl = await POSTER.renderPosterImage(state);
      }
      slot.innerHTML = `
        <div class="poster-preview-wrap">
          <p class="poster-hint">👇 微信里直接长按下方图片，即可保存发给男朋友炫耀！</p>
          <img class="poster-img" src="${posterDataUrl}" alt="李大集团年度鉴定海报" />
        </div>
      `;
      if (btn) btn.textContent = '✅ 海报已生成（长按上图保存）';
      slot.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (e) {
      showToast('海报生成失败，可直接截屏保存当前战绩');
      if (btn) btn.textContent = '📸 重新生成海报';
    } finally {
      posterBusy = false;
    }
  }

  function openBellMenu() {
    if (!ENGINE.canUseBell(state)) {
      if (state.bellLeft <= 0) showToast('李二把铃铛电池抠了（本局 2 次已用完）');
      else showToast('这一单已经使唤过啦，下一单再按铃！');
      return;
    }
    AUDIO.playBell();
    const list = ENGINE.getAvailableBells(state);
    el.bellModalBody.innerHTML = `
      <h2 class="modal-title">🔔 叮——李总，您吩咐！</h2>
      <p class="modal-sub">本局剩余 ${state.bellLeft} 次任性特权（不影响盖楼，只记搞笑账单）</p>
      <div class="bell-grid">
        ${list.map((b) => `
          <button class="bell-choice" type="button" data-bell="${b.id}" ${b.used ? 'disabled' : ''}>
            <span class="bell-choice-cat ${b.category === 'drama' ? 'is-drama' : ''}">${b.category === 'massage' ? '💆 按摩私梗' : '🎬 短剧私梗'}</span>
            <span class="bell-choice-name">${escapeHtml(b.name)}</span>
            <span class="bell-choice-meta">${escapeHtml(b.shortEmp)} · 花 ${b.cost} 万</span>
          </button>
        `).join('')}
      </div>
      <div class="cta-row">
        <button class="big-btn is-secondary" type="button" id="btnCloseBell">算了，先去挣钱</button>
      </div>
    `;
    el.bellModal.classList.remove('hidden');
  }

  function showBellResultModal() {
    const res = state.lastBellResult;
    const b = res.bell;
    if (b.category === 'massage') AUDIO.playMassageGun(b.id === 'B02');
    else AUDIO.playPaper();

    const visual = b.useMassageArt
      ? `<img class="bell-scene-img" src="assets/massage.jpg" alt="按肩高光" />`
      : `<div style="display:flex;justify-content:center;margin-bottom:8px;">${SVG.getProp(b.propKey)}</div>`;

    el.bellModalBody.innerHTML = `
      <h2 class="modal-title">${escapeHtml(b.title)}</h2>
      ${res.tourSticker ? `<p class="modal-sub" style="color:#B4281B;">★ ${escapeHtml(res.tourSticker)}</p>` : ''}
      ${visual}
      <div class="desk-lines" style="margin-bottom:10px;">
        ${b.lines.map((l) => `<p class="bubble-line">${escapeHtml(l)}</p>`).join('')}
        ${res.overdraftLine ? `<p class="bubble-line is-quip">${escapeHtml(res.overdraftLine)}</p>` : ''}
        <p class="bubble-line is-highlight">💸 账本：${escapeHtml(b.ledgerNote)}</p>
      </div>
      <div class="cta-row">
        <button class="big-btn is-gold" type="button" id="btnCloseBell">爽了，继续营业 →</button>
      </div>
    `;
    el.bellModal.classList.remove('hidden');
  }

  function openLedgerModal() {
    const openDebts = state.pieDebts.filter((d) => d.status === 'OPEN');
    const items = [];
    items.push(`<div class="ledger-item">🏢 当前楼层：${state.floorLevel}F（累计收入 ${state.turnover}万｜账上余额 ${state.money}万）</div>`);
    if (openDebts.length > 0) {
      items.push(`<div class="ledger-item">🫓 未兑现饼债（${openDebts.length} 笔，每笔终局扣 6 万）：<br/>${openDebts.map((d) => '• ' + DATA.EMPLOYEES[d.employee].name + '：「' + escapeHtml(d.quote) + '」').join('<br/>')}</div>`);
    } else {
      items.push(`<div class="ledger-item">🫓 饼债记录：目前清白，未欠员工大饼。</div>`);
    }
    const signs = [];
    for (let lv = state.floorLevel; lv >= 1; lv--) {
      const s = state.floorGoldSign[lv] || state.floorSigns[lv][0] || DATA.FLOOR_THRESHOLDS[lv - 1].defaultName;
      signs.push(lv + 'F：' + escapeHtml(s));
    }
    items.push(`<div class="ledger-item">🪧 集团外墙招牌：<br/>${signs.join('<br/>')}</div>`);
    if (state.bellHistory.length > 0) {
      items.push(`<div class="ledger-item">🔔 已用任性指令：<br/>${state.bellHistory.map((b) => '• ' + escapeHtml(b.highlight)).join('<br/>')}</div>`);
    }

    el.ledgerModalBody.innerHTML = `
      <h2 class="modal-title">📒 李大集团内部账本</h2>
      <p class="modal-sub">随时查阅，不影响当前订单进度</p>
      <div class="ledger-list">${items.join('')}</div>
      <div class="cta-row">
        <button class="big-btn is-secondary" type="button" id="btnCloseLedger">收起账本</button>
        <button class="big-btn" type="button" id="btnResetInLedger">重新开局</button>
      </div>
    `;
    el.ledgerModal.classList.remove('hidden');
  }

  function render(opts) {
    const o = opts || {};
    renderHUD(Boolean(o.floorUp));
    if (state.phase === 'ENDING') {
      renderEndingScreen();
      return;
    }
    el.endingOverlay.classList.add('hidden');

    if (state.phase === 'ASSIGN') renderAssignPhase();
    else if (state.phase === 'STAMP') renderStampPhase();
    else if (state.phase === 'FEEDBACK') renderFeedbackPhase();
    else if (state.phase === 'LAST_CALL') renderLastCallPhase();
    else if (state.phase === 'AUDIT_OFFER') renderAuditOfferPhase();
    else if (state.phase === 'AUDIT_EVIDENCE') renderAuditEvidencePhase();
  }

  function resetGame() {
    clearSnapshot();
    posterDataUrl = null;
    state = ENGINE.createInitialState();
    el.bellModal.classList.add('hidden');
    el.ledgerModal.classList.add('hidden');
    el.endingOverlay.classList.add('hidden');
    AUDIO.playPaper();
    render();
    saveSnapshot();
  }

  function bindEvents() {
    el.btnMute.addEventListener('click', () => {
      AUDIO.toggleMute();
      el.btnMute.textContent = AUDIO.muted ? '🔇' : '🔊';
      showToast(AUDIO.muted ? '已静音' : '音效已开启');
    });

    el.btnLedger.addEventListener('click', () => {
      AUDIO.playPaper();
      openLedgerModal();
    });

    el.btnBell.addEventListener('click', () => withLock(() => openBellMenu()));

    el.decisionZone.addEventListener('click', (e) => {
      const empBtn = e.target.closest('[data-emp]');
      if (empBtn) {
        return withLock(() => {
          const empId = empBtn.getAttribute('data-emp');
          AUDIO.playAssign();
          state = ENGINE.assignEmployee(state, empId);
          saveSnapshot();
          render();
        });
      }
      const stampBtn = e.target.closest('[data-stamp]');
      if (stampBtn) {
        return withLock(() => {
          const st = stampBtn.getAttribute('data-stamp');
          const prevFloor = state.floorLevel;
          state = ENGINE.commitOrder(state, st);
          const c = state.lastCommit;
          if (st === 'green') AUDIO.playStamp(false);
          else if (st === 'red') AUDIO.playStamp(true);
          else if (st === 'pie') AUDIO.playGold(true);
          else if (st === 'gold') AUDIO.playGold(false);

          if (c && c.retaliationEvent) {
            setTimeout(() => AUDIO.playRetaliation(), 160);
          }
          if (c && c.coda) {
            if (state.li2Status === 'ACQUIRED') setTimeout(() => AUDIO.playBell(), 240);
            else if (state.li2Status === 'RESERVED') setTimeout(() => AUDIO.playMassageGun(true), 240);
          }
          if (c) {
            spawnFloatMoney(c.income - (c.debtDeducted || 0));
          }
          saveSnapshot();
          render({ floorUp: state.floorLevel > prevFloor });
        });
      }
      if (e.target.closest('#btnNextOrder')) {
        return withLock(() => {
          AUDIO.playPaper();
          state = ENGINE.advanceAfterFeedback(state);
          saveSnapshot();
          render();
        });
      }
      if (e.target.closest('#btnLastCallBell')) {
        return withLock(() => openBellMenu());
      }
      if (e.target.closest('#btnEnterAudit')) {
        return withLock(() => {
          AUDIO.playRetaliation();
          state = ENGINE.enterFinalAudit(state);
          saveSnapshot();
          render();
        });
      }
      if (e.target.closest('#btnAuditNext')) {
        return withLock(() => {
          AUDIO.playPaper();
          state = ENGINE.advanceAuditBeat(state);
          saveSnapshot();
          render();
        });
      }
    });

    el.bellModal.addEventListener('click', (e) => {
      if (e.target === el.bellModal || e.target.closest('#btnCloseBell')) {
        el.bellModal.classList.add('hidden');
        render();
        return;
      }
      const choice = e.target.closest('[data-bell]');
      if (choice && !choice.disabled) {
        return withLock(() => {
          const id = choice.getAttribute('data-bell');
          const prevMoney = state.money;
          state = ENGINE.applyBell(state, id);
          spawnFloatMoney(state.money - prevMoney);
          saveSnapshot();
          renderHUD(false);
          showBellResultModal();
        });
      }
    });

    el.ledgerModal.addEventListener('click', (e) => {
      if (e.target === el.ledgerModal || e.target.closest('#btnCloseLedger')) {
        el.ledgerModal.classList.add('hidden');
        return;
      }
      if (e.target.closest('#btnResetInLedger')) {
        resetGame();
      }
    });

    el.endingOverlay.addEventListener('click', (e) => {
      if (e.target.closest('#btnMakePoster')) {
        handleGeneratePoster();
      } else if (e.target.closest('#btnRestart')) {
        resetGame();
      }
    });
  }

  function init() {
    el.app = $('app');
    el.hudOrder = $('hudOrder');
    el.hudMoney = $('hudMoney');
    el.hudFloor = $('hudFloor');
    el.btnLedger = $('btnLedger');
    el.btnMute = $('btnMute');
    el.towerViewport = $('towerViewport');
    el.towerImg = $('towerImg');
    el.signRibbon = $('signRibbon');
    el.floorTag = $('floorTag');
    el.signMain = $('signMain');
    el.signSide = $('signSide');
    el.moneyFloatLayer = $('moneyFloatLayer');
    el.deskCard = $('deskCard');
    el.btnBell = $('btnBell');
    el.bellIconWrap = $('bellIconWrap');
    el.bellBadge = $('bellBadge');
    el.decisionZone = $('decisionZone');
    el.bellModal = $('bellModal');
    el.bellModalBody = $('bellModalBody');
    el.ledgerModal = $('ledgerModal');
    el.ledgerModalBody = $('ledgerModalBody');
    el.endingOverlay = $('endingOverlay');

    state = loadSnapshot() || ENGINE.createInitialState();
    bindEvents();
    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
