// 《李总，按您说的办了》纯状态机与数值账本引擎（兼容浏览器与 Node.js 万局跑测）
(function (root) {
  'use strict';

  const DATA = (typeof module !== 'undefined' && module.exports)
    ? require('./data.js')
    : root.GAME_DATA;

  function createInitialState(runId) {
    return {
      version: 2,
      runId: runId || ('run_' + Date.now() + '_' + Math.floor(Math.random() * 100000)),
      orderIndex: 1,
      phase: 'ASSIGN', // ASSIGN | STAMP | FEEDBACK | LAST_CALL | AUDIT_OFFER | AUDIT_EVIDENCE | ENDING
      money: 0,
      turnover: 0,
      ego: 0,
      bellSpent: 0,
      piePaidTotal: 0,
      mood: { li2: 0, li3: 0, li4: 0 },
      flags: {},
      pieDebts: [],
      bellLeft: 2,
      bellMassage: 0,
      bellDrama: 0,
      bellHistory: [],
      usedBellIds: [],
      bellUsedInOrder: {},
      floorLevel: 1,
      floorSigns: { 1: [], 2: [], 3: [], 4: [], 5: [] },
      floorGoldSign: { 1: null, 2: null, 3: null, 4: null, 5: null },
      historyHighlights: [],
      orderHistory: [],
      settledOrderIds: [],
      retaliations: { li2: 0, li3: 0, li4: 0 },
      stampCount: { green: 0, red: 0, pie: 0, gold: 0 },
      dispatchCount: { li2: 0, li3: 0, li4: 0 },
      li4Introduced: false,
      li2QuipUsed: 0,
      k02QuipUsed: { li2: false, li3: false, li4: false },
      overdraftShown: false,
      lastCallClosed: false,
      li2Status: 'ACTIVE', // ACTIVE | ACQUIRED | STAYED | RESERVED
      selectedEmployee: null,
      lastCommit: null,
      endingId: null,
      posterData: null
    };
  }

  function cloneState(s) {
    return JSON.parse(JSON.stringify(s));
  }

  function calcFloorLevel(turnover) {
    let lv = 1;
    for (let i = 0; i < DATA.FLOOR_THRESHOLDS.length; i++) {
      if (turnover >= DATA.FLOOR_THRESHOLDS[i].minTurnover) {
        lv = DATA.FLOOR_THRESHOLDS[i].level;
      }
    }
    return lv;
  }

  function getOpenDebtsFor(state, empId) {
    return state.pieDebts.filter((d) => d.status === 'OPEN' && (!empId || d.employee === empId));
  }

  function getOrderByIndex(idx) {
    return DATA.ORDERS[idx - 1] || null;
  }

  function resolveOrderView(state) {
    const order = getOrderByIndex(state.orderIndex);
    if (!order) return null;

    let tag = order.tag;
    let title = order.title;
    let brief = order.brief || [];
    let variant = 'base';
    let routes = order.routes;
    let extraNote = '';

    if (order.recallKey) {
      const hitVal = state.flags[order.recallKey];
      if (hitVal && order.recallBriefs && order.recallBriefs[hitVal]) {
        variant = 'recall';
        brief = order.recallBriefs[hitVal];
        routes = order.recallRoutes;
      } else {
        variant = 'fallback';
        tag = order.fallbackTag || order.tag;
        title = order.fallbackTitle || order.title;
        brief = order.fallbackBrief;
        routes = order.fallbackRoutes;
      }
      if (order.id === 'E06' && state.flags.K02) {
        extraNote = '金章便签：肩颈项目优先，录音靠后。';
      }
    } else if (order.isPieAudit) {
      const openAll = getOpenDebtsFor(state);
      if (openAll.length > 0) {
        variant = 'hasDebt';
        brief = order.briefHasDebt;
      } else {
        variant = 'allClean';
        brief = order.briefNoDebt;
      }
    } else if (typeof order.getBrief === 'function') {
      brief = order.getBrief(state.flags);
    }

    const employeeCards = ['li2', 'li3', 'li4'].map((empId) => {
      const emp = DATA.EMPLOYEES[empId];
      let routeObj;
      let debtQuote = null;
      let debtAmount = 0;
      if (order.isPieAudit) {
        const empDebts = getOpenDebtsFor(state, empId);
        if (variant === 'allClean') {
          routeObj = order.routes[empId].allClean;
        } else if (empDebts.length > 0) {
          routeObj = order.routes[empId].hasDebt;
          debtQuote = empDebts[0].quote;
          debtAmount = empDebts[0].amount;
        } else {
          routeObj = order.routes[empId].noDebtWatch;
        }
      } else {
        routeObj = routes[empId];
      }
      return {
        empId,
        cardTitle: emp.cardTitle,
        strikePrefix: emp.strikePrefix || '',
        displayTail: emp.displayTail || emp.cardTitle,
        img: emp.img,
        mood: state.mood[empId],
        preview: routeObj.preview,
        debtQuote,
        debtAmount
      };
    });

    return {
      order,
      id: order.id,
      index: order.index,
      base: order.base,
      isGold: order.isGold,
      tag,
      title,
      brief,
      extraNote,
      variant,
      propKey: order.propKey,
      bellIntro: order.bellIntro || '',
      employeeCards
    };
  }

  function getRouteForEmployee(state, empId) {
    const order = getOrderByIndex(state.orderIndex);
    if (!order) return null;
    if (order.recallKey) {
      const hitVal = state.flags[order.recallKey];
      const useRecall = Boolean(hitVal && order.recallBriefs && order.recallBriefs[hitVal]);
      const branch = useRecall ? order.recallRoutes[empId] : order.fallbackRoutes[empId];
      return { branch, mode: useRecall ? 'recall' : 'fallback', debt: null };
    }
    if (order.isPieAudit) {
      const openAll = getOpenDebtsFor(state);
      if (openAll.length === 0) {
        return { branch: order.routes[empId].allClean, mode: 'allClean', debt: null };
      }
      const empDebts = getOpenDebtsFor(state, empId);
      if (empDebts.length > 0) {
        return { branch: order.routes[empId].hasDebt, mode: 'hasDebt', debt: empDebts[0] };
      }
      return { branch: order.routes[empId].noDebtWatch, mode: 'noDebtWatch', debt: null };
    }
    return { branch: order.routes[empId], mode: 'base', debt: null };
  }

  function calcStampPreview(state, empId) {
    const order = getOrderByIndex(state.orderIndex);
    const emp = DATA.EMPLOYEES[empId];
    const resolved = getRouteForEmployee(state, empId);
    const branch = resolved.branch;
    const B = order.base;
    const e09DebtCost = (order.isPieAudit && resolved.mode === 'hasDebt') ? 6 : 0;
    const e11DebtCount = order.isFinalAudit ? getOpenDebtsFor(state).length : 0;

    const greenInc = B + emp.greenBonus;
    const redInc = B - 2;
    const thirdType = order.isGold ? 'gold' : 'pie';
    const thirdObj = order.isGold ? branch.gold : branch.yellow;
    const thirdInc = order.isGold ? B : (B + 4);

    let extraDebtTag = '';
    if (e09DebtCost > 0) extraDebtTag = '另还债-6万';
    else if (e11DebtCount > 0) extraDebtTag = '终局清债-' + (e11DebtCount * 6) + '万';

    return {
      green: {
        type: 'green',
        label: '就这么办',
        preview: branch.green.preview,
        income: greenInc,
        costTag: extraDebtTag || (order.index <= 4 ? '留作后续隐患' : '立刻入账')
      },
      red: {
        type: 'red',
        label: '给我重做！',
        preview: branch.red.preview,
        income: redInc,
        costTag: emp.name + '怨气+1'
      },
      third: {
        type: thirdType,
        label: order.isGold ? '李总特批' : '画大饼',
        preview: thirdObj.preview,
        income: thirdInc,
        costTag: order.isGold ? (order.goldTitle || '永久制度') : ('欠' + emp.name + '6万')
      }
    };
  }

  function assignEmployee(rawState, empId) {
    if (!DATA.EMPLOYEES[empId]) return rawState;
    if (rawState.phase !== 'ASSIGN') return rawState;
    const s = cloneState(rawState);
    const order = getOrderByIndex(s.orderIndex);
    const resolved = getRouteForEmployee(s, empId);
    const branch = resolved.branch;

    const introLines = [];
    // 小李子首次派活交代改姓前因
    if (empId === 'li4' && !s.li4Introduced) {
      s.li4Introduced = true;
      introLines.push(DATA.EMPLOYEES.li4.firstIntro);
    } else if (s.flags.K02 && !s.k02QuipUsed[empId] && order.index > 2 && order.index < 11) {
      s.k02QuipUsed[empId] = true;
      introLines.push(DATA.EMPLOYEES[empId].k02Quip);
    } else if (empId === 'li2' && s.li2QuipUsed < DATA.EMPLOYEES.li2.defaultQuips.length && order.index >= 3 && order.index <= 8) {
      introLines.push(DATA.EMPLOYEES.li2.defaultQuips[s.li2QuipUsed]);
      s.li2QuipUsed += 1;
    }

    const resultLines = typeof branch.getResult === 'function'
      ? branch.getResult(resolved.debt)
      : branch.result.slice();

    s.selectedEmployee = empId;
    s.phase = 'STAMP';
    s.currentAssignment = {
      empId,
      mode: resolved.mode,
      debtId: resolved.debt ? resolved.debt.id : null,
      debtQuote: resolved.debt ? resolved.debt.quote : null,
      introLines,
      resultLines,
      stamps: calcStampPreview(s, empId)
    };
    return s;
  }

  function pushHighlight(state, id, priority, text) {
    if (!text) return;
    if (state.historyHighlights.some((h) => h.id === id)) return;
    state.historyHighlights.push({ id, priority, text });
  }

  function applySign(state, signText, isGold) {
    if (!signText) return;
    const lv = state.floorLevel;
    if (isGold) {
      if (state.floorGoldSign[lv] && state.floorSigns[lv].indexOf(state.floorGoldSign[lv]) < 0) {
        state.floorSigns[lv].unshift(state.floorGoldSign[lv]);
      }
      state.floorGoldSign[lv] = signText;
    } else {
      if (state.floorSigns[lv].indexOf(signText) < 0) {
        state.floorSigns[lv].unshift(signText);
      }
    }
  }

  function commitOrder(rawState, stampType) {
    if (rawState.phase !== 'STAMP' || !rawState.selectedEmployee) return rawState;
    const order = getOrderByIndex(rawState.orderIndex);
    if (!order) return rawState;
    // 防重复结算硬锁
    if (rawState.settledOrderIds.indexOf(order.id) >= 0) return rawState;

    const validThird = order.isGold ? 'gold' : 'pie';
    if (stampType !== 'green' && stampType !== 'red' && stampType !== validThird) {
      return rawState;
    }

    const s = cloneState(rawState);
    const empId = s.selectedEmployee;
    const emp = DATA.EMPLOYEES[empId];
    const resolved = getRouteForEmployee(s, empId);
    const branch = resolved.branch;
    const B = order.base;

    let income = B;
    let egoGain = 0;
    let feedbackLines = [];
    let actionObj = null;
    let isGoldAction = false;

    if (stampType === 'green') {
      actionObj = branch.green;
      income = B + emp.greenBonus;
      egoGain = emp.greenEgo;
      s.stampCount.green += 1;
    } else if (stampType === 'red') {
      actionObj = branch.red;
      income = B - 2;
      egoGain = 3;
      s.stampCount.red += 1;
      s.mood[empId] += 1;
    } else if (stampType === 'pie') {
      actionObj = branch.yellow;
      income = B + 4;
      egoGain = 5;
      s.stampCount.pie += 1;
    } else if (stampType === 'gold') {
      actionObj = branch.gold;
      income = B;
      egoGain = 8;
      isGoldAction = true;
      s.stampCount.gold += 1;
    }

    feedbackLines = typeof actionObj.getFeedback === 'function'
      ? actionObj.getFeedback(resolved.debt)
      : actionObj.feedback.slice();

    // 1. 写入毛收入与排面
    s.turnover += income;
    s.money += income;
    s.ego += egoGain;
    s.dispatchCount[empId] += 1;

    // 2. 写入 flag / pieDebt / li2Status
    if (actionObj.flagKey) {
      s.flags[actionObj.flagKey] = actionObj.flagVal;
    }
    if (stampType === 'pie' && actionObj.pieQuote) {
      s.pieDebts.push({
        id: 'P' + order.index + '-' + empId,
        order: order.index,
        employee: empId,
        quote: actionObj.pieQuote,
        amount: 6,
        status: 'OPEN',
        paidAt: null
      });
      pushHighlight(s, 'PIE-' + order.id, 90, '亲口承诺' + emp.name + '：「' + actionObj.pieQuote + '」');
    }
    if (order.isFinalAudit && actionObj.li2Status) {
      s.li2Status = actionObj.li2Status;
    }

    // 3. 饼债实际扣款（E09 追讨该员工最早一笔，E11 清账全部剩余）
    let debtDeducted = 0;
    let debtPaidNotes = [];
    if (order.isPieAudit && resolved.mode === 'hasDebt' && resolved.debt) {
      const target = s.pieDebts.find((d) => d.id === resolved.debt.id && d.status === 'OPEN');
      if (target) {
        target.status = 'PAID';
        target.paidAt = 9;
        debtDeducted += target.amount;
        s.money -= target.amount;
        s.piePaidTotal += target.amount;
        debtPaidNotes.push('现场还债 -6 万（' + target.quote + '）');
      }
    }
    if (order.isFinalAudit) {
      const remaining = s.pieDebts.filter((d) => d.status === 'OPEN');
      for (let i = 0; i < remaining.length; i++) {
        remaining[i].status = 'PAID';
        remaining[i].paidAt = 11;
        debtDeducted += remaining[i].amount;
        s.money -= remaining[i].amount;
        s.piePaidTotal += remaining[i].amount;
      }
      if (remaining.length > 0) {
        debtPaidNotes.push('终局结清剩余 ' + remaining.length + ' 笔饼债，共扣 ' + (remaining.length * 6) + ' 万');
      }
    }

    // 4. 检查怨气满 3 反杀并回落至 1
    let retaliationEvent = null;
    if (s.mood[empId] >= 3) {
      const ret = DATA.RETALIATIONS[empId];
      s.mood[empId] = 1;
      s.retaliations[empId] += 1;
      s.ego += ret.ego;
      retaliationEvent = ret;
      pushHighlight(s, 'RET-' + empId + '-' + s.retaliations[empId], 95, ret.highlight);
    }

    // 5. 计算自动盖楼与招牌
    const prevFloor = s.floorLevel;
    const newFloor = calcFloorLevel(s.turnover);
    let floorUp = null;
    if (newFloor > prevFloor) {
      s.floorLevel = newFloor;
      const flObj = DATA.FLOOR_THRESHOLDS[newFloor - 1];
      floorUp = {
        from: prevFloor,
        to: newFloor,
        name: flObj.defaultName,
        img: flObj.img,
        line: flObj.upgradeLine
      };
      if (newFloor === 5) {
        pushHighlight(s, 'FLOOR5', 20, '一路把地下室盖成五楼金色李大雕像总部。');
      }
    }
    if (actionObj.sign) {
      applySign(s, actionObj.sign, isGoldAction);
    }

    // 6. 事迹记录
    if (actionObj.highlight) {
      let prio = 75;
      if (order.isFinalAudit) prio = 98;
      else if (isGoldAction) prio = 85;
      else if (resolved.mode === 'recall') prio = 80;
      else if (stampType === 'red') prio = 65;
      pushHighlight(s, order.id + '-' + stampType, prio, actionObj.highlight);
    }

    // 7. 记录结算状态
    s.settledOrderIds.push(order.id);
    s.orderHistory.push({
      orderId: order.id,
      index: order.index,
      empId,
      stampType,
      mode: resolved.mode,
      income,
      debtDeducted,
      moneyAfter: s.money,
      turnoverAfter: s.turnover,
      floorAfter: s.floorLevel
    });

    const coda = order.isFinalAudit ? order.codas[s.li2Status] : null;
    s.lastCommit = {
      orderId: order.id,
      empId,
      stampType,
      income,
      debtDeducted,
      debtPaidNotes,
      feedbackLines,
      retaliationEvent,
      floorUp,
      coda,
      signAdded: actionObj.sign || null,
      isGoldSign: isGoldAction
    };

    s.phase = 'FEEDBACK';
    return s;
  }

  function canUseBell(state) {
    if (state.bellLeft <= 0) return false;
    if (state.orderIndex === 1) return false;
    if (state.lastCallClosed) return false;
    if (state.phase === 'LAST_CALL') return true;
    if (state.orderIndex >= 2 && state.orderIndex <= 10 && (state.phase === 'ASSIGN' || state.phase === 'STAMP')) {
      return !state.bellUsedInOrder[state.orderIndex];
    }
    return false;
  }

  function getAvailableBells(state) {
    return DATA.BELLS.map((b) => ({
      id: b.id,
      name: b.name,
      shortEmp: b.shortEmp,
      category: b.category,
      cost: b.cost,
      used: state.usedBellIds.indexOf(b.id) >= 0
    }));
  }

  function applyBell(rawState, bellId) {
    if (!canUseBell(rawState)) return rawState;
    if (rawState.usedBellIds.indexOf(bellId) >= 0) return rawState;
    const bell = DATA.BELLS.find((b) => b.id === bellId);
    if (!bell) return rawState;

    const s = cloneState(rawState);
    s.bellLeft -= 1;
    s.usedBellIds.push(bellId);
    s.money -= bell.cost;
    s.bellSpent += bell.cost;
    s.ego += bell.ego;

    let tourSticker = null;
    if (bell.category === 'massage') {
      s.bellMassage += 1;
      if (s.flags.K06) {
        tourSticker = s.bellMassage === 1 ? '全国巡演第 1 站 · 老板椅' : '全国巡演第 2 站 · 老板椅背面';
      }
    } else {
      s.bellDrama += 1;
    }

    if (s.phase !== 'LAST_CALL') {
      s.bellUsedInOrder[s.orderIndex] = true;
    }

    let overdraftLine = '';
    if (s.money < 0 && !s.overdraftShown) {
      s.overdraftShown = true;
      overdraftLine = '李二看了一眼红字账本：「行，我先垫。你记着点。」';
    }

    s.bellHistory.push({
      id: bell.id,
      name: bell.name,
      category: bell.category,
      cost: bell.cost,
      orderIndex: s.orderIndex,
      highlight: bell.highlight
    });
    pushHighlight(s, 'BELL-' + bell.id, 100, bell.highlight);

    s.lastBellResult = {
      bell,
      tourSticker,
      overdraftLine
    };
    return s;
  }

  function getE11Evidence(state) {
    const openDebts = getOpenDebtsFor(state);
    let line = '「我看了一圈。董事长本人今天到底干了什么？」';
    let quoteBox = null;

    if (openDebts.length > 0) {
      const latest = openDebts[0];
      const empName = DATA.EMPLOYEES[latest.employee].name;
      line = '「你对' + empName + '亲口说的这句话，还没兑现吧？」';
      quoteBox = latest.quote;
    } else if (state.usedBellIds.indexOf('B02') >= 0) {
      line = '「续租十年这份合同，是拿肩膀震出来的？」';
    } else if (state.usedBellIds.indexOf('B04') >= 0) {
      line = '「二十万拍一集。龙王怎么还拎着筋膜枪？」';
    } else if (state.usedBellIds.indexOf('B01') >= 0) {
      line = '「十二万让李二按空气。这空气能带走吗？」';
    } else if (state.usedBellIds.indexOf('B03') >= 0) {
      line = '「账上这六台破壁机，你们公司准备打谁？」';
    } else if (state.flags.G10 === 'market') {
      line = '「你们公司上市敲钟，买两股真送葱啊？」';
    } else if (state.flags.G08 === 'recall_li4') {
      line = '「硒鼓今天来了吗？我想跟它单独谈谈。」';
    } else if (state.flags.G08 === 'fb_li3') {
      line = '「你们公司离过婚？打印机判给谁了？」';
    } else if (state.flags.G07 === 'recall_li4') {
      line = '「我进门就觉得，你家大门位置不太对劲。」';
    } else if (state.flags.G03 === 'wall') {
      line = '「我儿子来谈投资，还得先学攀岩过一米八门槛？」';
    } else if (state.flags.G02 === 'back') {
      line = '「那份间谍录音我听过。右肩确实比较硬。」';
    } else if (state.flags.G01 === 'paywall') {
      line = '「我困在电梯里，你们在外面卖了九块九开门？」';
    } else if (state.flags.G01 === 'elevator') {
      line = '「上回把我连人带电梯一起寄走的，是哪位？」';
    } else if (state.flags.G01 === 'salary') {
      line = '「上回那份女主角加班费，算得还挺明白。」';
    } else if (state.flags.K06) {
      line = '「全国巡演两站怎么全在老板椅上？」';
    } else if (state.flags.K02) {
      line = '「肩颈优先。这个制度我倒挺想带走。」';
    } else if (state.flags.K09) {
      line = '「你们老板真给钱？难怪这栋楼能盖到五层。」';
    } else if (state.flags.K10) {
      line = '「你敲钟和平常叫人按肩，用的是同一只铃？」';
    } else if ((state.retaliations.li2 + state.retaliations.li3 + state.retaliations.li4) > 0) {
      line = '「公司拢共四个人，怎么还有董事长投诉记录？」';
    }

    // 选一名角落举牌员工
    const order = ['li2', 'li3', 'li4'].sort((a, b) => {
      if (state.mood[b] !== state.mood[a]) return state.mood[b] - state.mood[a];
      if (state.retaliations[b] !== state.retaliations[a]) return state.retaliations[b] - state.retaliations[a];
      return state.dispatchCount[b] - state.dispatchCount[a];
    });
    const topEmp = order[0];
    const spicy = state.mood[topEmp] >= 2 || state.retaliations[topEmp] > 0;
    const plaqueMap = {
      li2: spicy ? '「我的右手能单独谈价吗？」' : '「她今天挺好伺候。」',
      li3: spicy ? '「老板黑料另算。」' : '「这场戏我能拍吗？」',
      li4: spicy ? '「我带了全部复印件。」' : '「请问换股东要改姓吗？」'
    };

    return {
      line,
      quoteBox,
      openDebtCount: openDebts.length,
      openDebtSum: openDebts.length * 6,
      plaqueEmp: DATA.EMPLOYEES[topEmp].name,
      plaqueText: plaqueMap[topEmp]
    };
  }

  function advanceAfterFeedback(rawState) {
    if (rawState.phase !== 'FEEDBACK') return rawState;
    const s = cloneState(rawState);
    s.selectedEmployee = null;
    s.currentAssignment = null;

    if (s.orderIndex < 10) {
      s.orderIndex += 1;
      s.phase = 'ASSIGN';
      return s;
    }
    if (s.orderIndex === 10) {
      s.phase = 'LAST_CALL';
      return s;
    }
    // orderIndex === 11 -> 结算结局
    return resolveEnding(s);
  }

  function enterFinalAudit(rawState) {
    if (rawState.phase !== 'LAST_CALL') return rawState;
    const s = cloneState(rawState);
    s.lastCallClosed = true;
    s.orderIndex = 11;
    s.phase = 'AUDIT_OFFER';
    return s;
  }

  function advanceAuditBeat(rawState) {
    const s = cloneState(rawState);
    if (s.phase === 'AUDIT_OFFER') {
      s.phase = 'AUDIT_EVIDENCE';
      return s;
    }
    if (s.phase === 'AUDIT_EVIDENCE') {
      s.phase = 'ASSIGN';
      return s;
    }
    return s;
  }

  function pickReviews(state) {
    const out = {};
    ['li2', 'li3', 'li4'].forEach((id) => {
      const pool = DATA.REVIEWS[id];
      const hit = pool.find((r) => r.test(state)) || pool[pool.length - 1];
      out[id] = {
        empId: id,
        label: (id === 'li2' && state.li2Status === 'ACQUIRED') ? '匿名离职员工' : '匿名员工',
        text: hit.text,
        isDefault: hit === pool[pool.length - 1]
      };
    });
    return out;
  }

  function resolveEnding(rawState) {
    const s = cloneState(rawState);
    if (s.endingId && s.posterData) {
      s.phase = 'ENDING';
      return s;
    }

    const M = s.bellMassage;
    const D = s.bellDrama;
    const R = s.retaliations.li2 + s.retaliations.li3 + s.retaliations.li4;
    const P = s.pieDebts.length;
    const K = s.stampCount.gold;
    const C = s.money;

    let endingId = 'END08';
    if (M === 2) endingId = 'END01';
    else if (D === 2) endingId = 'END02';
    else if (M === 1 && D === 1) endingId = 'END03';
    else if (R >= 1) endingId = 'END04';
    else if (P >= 3) endingId = 'END05';
    else if (K >= 3) endingId = 'END06';
    else if (M === 1) endingId = 'END01';
    else if (D === 1) endingId = 'END02';
    else if (C >= 272) endingId = 'END07';

    const def = DATA.ENDINGS[endingId];
    const subtitle = def.subtitle
      .replace('{F}', String(s.floorLevel))
      .replace('{P}', String(P))
      .replace('{K}', String(K));
    const sceneText = s.li2Status === 'ACQUIRED' ? def.sceneAcquired : def.sceneStayed;

    // 选出两条不重复的最高优先级事迹
    const highlights = s.historyHighlights.slice().sort((a, b) => b.priority - a.priority);
    let chosenHighlights = [];
    if (endingId === 'END03') {
      const mBell = s.bellHistory.find((b) => b.category === 'massage');
      const dBell = s.bellHistory.find((b) => b.category === 'drama');
      if (mBell) chosenHighlights.push(mBell.highlight);
      if (dBell) chosenHighlights.push(dBell.highlight);
    } else if (endingId === 'END01' || endingId === 'END02') {
      const cat = endingId === 'END01' ? 'massage' : 'drama';
      s.bellHistory.filter((b) => b.category === cat).forEach((b) => {
        if (chosenHighlights.length < 2) chosenHighlights.push(b.highlight);
      });
    }
    for (let i = 0; i < highlights.length && chosenHighlights.length < 2; i++) {
      if (chosenHighlights.indexOf(highlights[i].text) < 0) {
        chosenHighlights.push(highlights[i].text);
      }
    }
    if (chosenHighlights.length === 0) {
      chosenHighlights.push('把地下室一路盖到了 ' + s.floorLevel + ' 楼。');
    }

    const reviews = pickReviews(s);
    // 为海报挑一条最有代表性的匿名锐评
    const prefMap = {
      END01: 'li2',
      END02: 'li3',
      END03: 'li2',
      END04: s.retaliations.li2 >= 1 ? 'li2' : (s.retaliations.li3 >= 1 ? 'li3' : 'li4'),
      END05: 'li4',
      END06: 'li4',
      END07: 'li2',
      END08: 'li2'
    };
    const prefEmp = prefMap[endingId] || 'li2';
    let posterReview = reviews[prefEmp];
    if (posterReview.isDefault) {
      const nonDef = ['li2', 'li3', 'li4'].map((id) => reviews[id]).find((r) => !r.isDefault);
      if (nonDef) posterReview = nonDef;
    }

    // 整理每层代表招牌
    const floorDisplaySigns = {};
    for (let lv = 1; lv <= s.floorLevel; lv++) {
      floorDisplaySigns[lv] = s.floorGoldSign[lv]
        || s.floorSigns[lv][0]
        || DATA.FLOOR_THRESHOLDS[lv - 1].defaultName;
    }

    s.endingId = endingId;
    s.phase = 'ENDING';
    s.posterData = {
      endingId,
      title: def.title,
      subtitle,
      sceneText,
      useMassageArt: Boolean(def.useMassageArtIfStayed && s.li2Status !== 'ACQUIRED'),
      floorLevel: s.floorLevel,
      floorDisplaySigns,
      turnover: s.turnover,
      money: s.money,
      li2Status: s.li2Status,
      highlights: chosenHighlights,
      reviews,
      posterReview
    };
    return s;
  }

  const ENGINE = {
    createInitialState,
    calcFloorLevel,
    resolveOrderView,
    getRouteForEmployee,
    calcStampPreview,
    assignEmployee,
    commitOrder,
    canUseBell,
    getAvailableBells,
    applyBell,
    getE11Evidence,
    advanceAfterFeedback,
    enterFinalAudit,
    advanceAuditBeat,
    resolveEnding
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = ENGINE;
  } else {
    root.GAME_ENGINE = ENGINE;
  }
})(typeof window !== 'undefined' ? window : globalThis);
