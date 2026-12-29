// 《李总，按您说的办了》1080x1440 微信长按可保存战绩海报合成器
(function (root) {
  'use strict';

  function loadImage(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  function wrapLines(ctx, text, maxWidth) {
    const lines = [];
    const paras = String(text || '').split('\n');
    for (let p = 0; p < paras.length; p++) {
      let cur = '';
      const chars = Array.from(paras[p]);
      for (let i = 0; i < chars.length; i++) {
        const test = cur + chars[i];
        if (ctx.measureText(test).width > maxWidth && cur.length > 0) {
          lines.push(cur);
          cur = chars[i];
        } else {
          cur = test;
        }
      }
      if (cur) lines.push(cur);
    }
    return lines;
  }

  function drawRoundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  async function renderPosterImage(state) {
    const p = state.posterData;
    const DATA = root.GAME_DATA;
    const W = 1080;
    const H = 1440;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    const fontStack = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';

    // 1. 奶油黄漫画纸背景 + 粗黑外框
    ctx.fillStyle = '#FFF5DC';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(224, 62, 45, 0.05)';
    for (let y = 20; y < H; y += 28) {
      for (let x = 20; x < W; x += 28) {
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    drawRoundRect(ctx, 28, 28, W - 56, H - 56, 26);
    ctx.fillStyle = '#FFF9EC';
    ctx.fill();
    ctx.lineWidth = 8;
    ctx.strokeStyle = '#1F1A17';
    ctx.stroke();

    // 2. 顶部鉴定区 (Y 56 - 265)
    ctx.fillStyle = '#E03E2D';
    drawRoundRect(ctx, 330, 56, 420, 48, 24);
    ctx.fill();
    ctx.font = '700 26px ' + fontStack;
    ctx.fillStyle = '#FFFDF7';
    ctx.textAlign = 'center';
    ctx.fillText('李大集团 · 董事长年度鉴定', W / 2, 89);

    let titleSize = p.title.length > 9 ? 60 : (p.title.length > 6 ? 68 : 78);
    ctx.font = '900 ' + titleSize + 'px ' + fontStack;
    ctx.fillStyle = '#1F1A17';
    ctx.fillText(p.title, W / 2, 180);

    ctx.font = '600 30px ' + fontStack;
    ctx.fillStyle = '#5B4E44';
    const subLines = wrapLines(ctx, p.subtitle, 900);
    subLines.slice(0, 2).forEach((ln, idx) => {
      ctx.fillText(ln, W / 2, 228 + idx * 38);
    });

    // 3. 中部视觉展示区：左侧 1F-5F 竖向拼装高楼 + 右侧李大主图 (Y 290 - 760)
    const boxY = 292;
    const boxH = 468;
    // 左侧高楼
    const towerX = 64;
    const towerW = 476;
    drawRoundRect(ctx, towerX, boxY, towerW, boxH, 18);
    ctx.fillStyle = '#FFF0CC';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#1F1A17';
    ctx.stroke();

    const floorImgs = await Promise.all(
      DATA.FLOOR_THRESHOLDS.slice(0, p.floorLevel).map((f) => loadImage(f.img))
    );
    const tierCount = p.floorLevel;
    const innerPad = 14;
    const usableH = boxH - innerPad * 2;
    const tierH = Math.floor(usableH / tierCount);
    ctx.save();
    drawRoundRect(ctx, towerX + 3, boxY + 3, towerW - 6, boxH - 6, 15);
    ctx.clip();
    for (let lv = tierCount; lv >= 1; lv--) {
      const slotIdx = tierCount - lv;
      const ty = boxY + innerPad + slotIdx * tierH;
      const img = floorImgs[lv - 1];
      if (img) {
        const iw = img.naturalWidth || img.width;
        const ih = img.naturalHeight || img.height;
        const targetRatio = (towerW - 12) / tierH;
        const srcRatio = iw / ih;
        let sx = 0, sy = 0, sw = iw, sh = ih;
        if (srcRatio > targetRatio) {
          sw = ih * targetRatio;
          sx = (iw - sw) / 2;
        } else {
          sh = iw / targetRatio;
          sy = lv === 5 ? 0 : (ih - sh) / 2;
        }
        ctx.drawImage(img, sx, sy, sw, sh, towerX + 6, ty, towerW - 12, tierH);
      } else {
        ctx.fillStyle = '#F7DFB3';
        ctx.fillRect(towerX + 6, ty, towerW - 12, tierH);
      }
      // 粗黑横梁遮盖接缝
      ctx.fillStyle = '#1F1A17';
      ctx.fillRect(towerX, ty + tierH - 4, towerW, 5);

      // 每层左侧楼层牌 + 动态招牌条
      ctx.fillStyle = lv === 5 ? '#F4B400' : '#E03E2D';
      drawRoundRect(ctx, towerX + 14, ty + 8, 56, 30, 8);
      ctx.fill();
      ctx.font = '900 20px ' + fontStack;
      ctx.fillStyle = lv === 5 ? '#1F1A17' : '#FFFDF7';
      ctx.textAlign = 'center';
      ctx.fillText(lv + 'F', towerX + 42, ty + 30);

      const signTxt = p.floorDisplaySigns[lv] || '';
      if (signTxt) {
        ctx.font = '800 20px ' + fontStack;
        const tw = Math.min(340, ctx.measureText(signTxt).width + 24);
        ctx.fillStyle = 'rgba(255,253,247,0.94)';
        drawRoundRect(ctx, towerX + 78, ty + 8, tw, 30, 8);
        ctx.fill();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = '#1F1A17';
        ctx.stroke();
        ctx.fillStyle = '#1F1A17';
        ctx.textAlign = 'left';
        ctx.fillText(signTxt.slice(0, 12), towerX + 90, ty + 30);
      }
    }
    ctx.restore();

    // 右侧李大主视觉
    const heroX = 562;
    const heroW = 454;
    const heroSrc = p.useMassageArt ? 'assets/massage.jpg' : 'assets/boss.jpg';
    const heroImg = await loadImage(heroSrc);
    drawRoundRect(ctx, heroX, boxY, heroW, boxH, 18);
    ctx.fillStyle = '#FFE4A3';
    ctx.fill();
    ctx.save();
    drawRoundRect(ctx, heroX + 3, boxY + 3, heroW - 6, boxH - 6, 15);
    ctx.clip();
    if (heroImg) {
      const iw = heroImg.naturalWidth || heroImg.width;
      const ih = heroImg.naturalHeight || heroImg.height;
      const scale = Math.max(heroW / iw, boxH / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      ctx.drawImage(heroImg, heroX + (heroW - dw) / 2, boxY + (boxH - dh) / 2, dw, dh);
    }
    ctx.restore();
    drawRoundRect(ctx, heroX, boxY, heroW, boxH, 18);
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#1F1A17';
    ctx.stroke();

    // 右上角盖一枚番茄红大章
    ctx.save();
    ctx.translate(heroX + heroW - 66, boxY + 62);
    ctx.rotate(-0.18);
    ctx.strokeStyle = 'rgba(224,62,45,0.88)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(0, 0, 44, 0, Math.PI * 2);
    ctx.stroke();
    ctx.font = '900 22px ' + fontStack;
    ctx.fillStyle = 'rgba(224,62,45,0.92)';
    ctx.textAlign = 'center';
    ctx.fillText(p.li2Status === 'ACQUIRED' ? '已售出' : '李大御批', 0, 8);
    ctx.restore();

    // 4. 经营成绩条 (Y 780 - 892)
    const statY = 782;
    drawRoundRect(ctx, 64, statY, 952, 108, 18);
    ctx.fillStyle = '#1F1A17';
    ctx.fill();

    const stats = [
      { label: '最终楼层', value: p.floorLevel + 'F 总部' },
      { label: '累计收入', value: p.turnover + '万' },
      { label: '账上余额', value: p.money + '万' },
      { label: '李二状态', value: p.li2Status === 'ACQUIRED' ? '已被挖走' : '御用留任' }
    ];
    stats.forEach((st, idx) => {
      const cx = 64 + (952 / 4) * (idx + 0.5);
      ctx.font = '600 22px ' + fontStack;
      ctx.fillStyle = '#F7DFB3';
      ctx.textAlign = 'center';
      ctx.fillText(st.label, cx, statY + 40);
      ctx.font = '900 34px ' + fontStack;
      ctx.fillStyle = idx === 2 && p.money < 0 ? '#FF6B5B' : '#FFFDF7';
      ctx.fillText(st.value, cx, statY + 86);
    });

    // 5. 本局光辉事迹 (Y 912 - 1152)
    const hlY = 914;
    drawRoundRect(ctx, 64, hlY, 952, 236, 18);
    ctx.fillStyle = '#FFFDF7';
    ctx.fill();
    ctx.lineWidth = 4.5;
    ctx.strokeStyle = '#1F1A17';
    ctx.stroke();

    ctx.fillStyle = '#F4B400';
    drawRoundRect(ctx, 90, hlY - 20, 224, 42, 10);
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = '#1F1A17';
    ctx.stroke();
    ctx.font = '900 24px ' + fontStack;
    ctx.fillStyle = '#1F1A17';
    ctx.textAlign = 'center';
    ctx.fillText('本局光辉事迹', 202, hlY + 9);

    ctx.textAlign = 'left';
    let curY = hlY + 64;
    p.highlights.slice(0, 2).forEach((hl, idx) => {
      ctx.font = '700 30px ' + fontStack;
      ctx.fillStyle = '#E03E2D';
      ctx.fillText(idx === 0 ? '①' : '②', 94, curY);
      ctx.fillStyle = '#1F1A17';
      const lns = wrapLines(ctx, hl, 830);
      lns.slice(0, 2).forEach((ln, li) => {
        ctx.fillText(ln, 134, curY + li * 40);
      });
      curY += lns.length > 1 ? 94 : 76;
    });

    // 6. 员工匿名锐评 (Y 1172 - 1344)
    const revY = 1174;
    drawRoundRect(ctx, 64, revY, 952, 166, 18);
    ctx.fillStyle = '#FFF0CC';
    ctx.fill();
    ctx.lineWidth = 4.5;
    ctx.strokeStyle = '#1F1A17';
    ctx.stroke();

    const revEmp = DATA.EMPLOYEES[p.posterReview.empId];
    const revImg = revEmp ? await loadImage(revEmp.img) : null;
    ctx.save();
    drawRoundRect(ctx, 88, revY + 22, 114, 122, 14);
    ctx.clip();
    if (revImg) {
      ctx.drawImage(revImg, 88, revY + 14, 114, 152);
    } else {
      ctx.fillStyle = '#2A6F97';
      ctx.fillRect(88, revY + 22, 114, 122);
    }
    ctx.restore();
    drawRoundRect(ctx, 88, revY + 22, 114, 122, 14);
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = '#1F1A17';
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.font = '800 24px ' + fontStack;
    ctx.fillStyle = '#2A6F97';
    ctx.fillText(p.posterReview.label + ' 匿名锐评：', 224, revY + 54);
    ctx.font = '700 32px ' + fontStack;
    ctx.fillStyle = '#1F1A17';
    const revLines = wrapLines(ctx, p.posterReview.text, 760);
    revLines.slice(0, 2).forEach((ln, idx) => {
      ctx.fillText(ln, 224, revY + 100 + idx * 42);
    });

    // 7. 底部游戏名落款
    ctx.textAlign = 'center';
    ctx.font = '800 26px ' + fontStack;
    ctx.fillStyle = '#6B5D53';
    ctx.fillText('《李总，按您说的办了》· 李大专属老板模拟器', W / 2, 1388);

    // 转为 Data URL 保证微信安卓/iOS 长按保存原生 <img> 稳定兼容
    return canvas.toDataURL('image/png');
  }

  root.POSTER_MAKER = { renderPosterImage };
})(typeof window !== 'undefined' ? window : globalThis);
