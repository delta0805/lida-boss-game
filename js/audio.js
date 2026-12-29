// 《李总，按您说的办了》纯代码 Web Audio 8 音效合成引擎（零外部音频）
(function (root) {
  'use strict';

  const STORAGE_KEY = 'lida_boss_muted_v2';

  class ComicAudio {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.muted = false;
      this.lastPlayed = {};
      this.activeNodes = [];
      try {
        this.muted = localStorage.getItem(STORAGE_KEY) === '1';
      } catch (e) {
        this.muted = false;
      }
      if (typeof document !== 'undefined') {
        document.addEventListener('visibilitychange', () => {
          if (document.hidden) this.stopAll();
        });
      }
    }

    unlock() {
      try {
        if (!this.ctx) {
          const AC = root.AudioContext || root.webkitAudioContext;
          if (!AC) return false;
          this.ctx = new AC();
          this.master = this.ctx.createGain();
          this.master.gain.value = this.muted ? 0 : 0.72;
          this.master.connect(this.ctx.destination);
        }
        if (this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
        return true;
      } catch (e) {
        return false;
      }
    }

    setMuted(flag) {
      this.muted = Boolean(flag);
      try {
        localStorage.setItem(STORAGE_KEY, this.muted ? '1' : '0');
      } catch (e) {}
      if (this.master && this.ctx) {
        const now = this.ctx.currentTime;
        this.master.gain.cancelScheduledValues(now);
        this.master.gain.setTargetAtTime(this.muted ? 0 : 0.72, now, 0.015);
      }
      if (this.muted) this.stopAll();
      return this.muted;
    }

    toggleMute() {
      return this.setMuted(!this.muted);
    }

    stopAll() {
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      this.activeNodes.forEach((n) => {
        try {
          if (n.gainNode) {
            n.gainNode.gain.cancelScheduledValues(now);
            n.gainNode.gain.setTargetAtTime(0.0001, now, 0.01);
          }
          if (n.stop) n.stop(now + 0.035);
        } catch (e) {}
      });
      this.activeNodes = [];
    }

    _canPlay(id) {
      if (this.muted) return false;
      if (!this.unlock()) return false;
      const t = performance.now();
      if (this.lastPlayed[id] && t - this.lastPlayed[id] < 60) return false;
      this.lastPlayed[id] = t;
      return true;
    }

    _noiseBuffer(durationSec) {
      const len = Math.max(1, Math.floor(this.ctx.sampleRate * durationSec));
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      return buf;
    }

    _track(node, gainNode) {
      node.gainNode = gainNode;
      this.activeNodes.push(node);
      node.onended = () => {
        const idx = this.activeNodes.indexOf(node);
        if (idx >= 0) this.activeNodes.splice(idx, 1);
      };
    }

    // S01 点人到岗
    playAssign() {
      if (!this._canPlay('S01')) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(680, now + 0.065);
      g.gain.setValueAtTime(0.28, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.095);
      osc.connect(g);
      g.connect(this.master);
      osc.start(now);
      osc.stop(now + 0.1);
      this._track(osc, g);
    }

    // S02 文件落桌
    playPaper() {
      if (!this._canPlay('S02')) return;
      const now = this.ctx.currentTime;
      const src = this.ctx.createBufferSource();
      src.buffer = this._noiseBuffer(0.14);
      const hp = this.ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 1400;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.18, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      src.connect(hp);
      hp.connect(g);
      g.connect(this.master);
      src.start(now);
      src.stop(now + 0.13);
      this._track(src, g);

      const thump = this.ctx.createOscillator();
      const tg = this.ctx.createGain();
      thump.type = 'triangle';
      thump.frequency.setValueAtTime(175, now);
      thump.frequency.exponentialRampToValueAtTime(70, now + 0.09);
      tg.gain.setValueAtTime(0.22, now);
      tg.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      thump.connect(tg);
      tg.connect(this.master);
      thump.start(now);
      thump.stop(now + 0.11);
      this._track(thump, tg);
    }

    // S03 公章砸下 (heavy=true 为红章重击)
    playStamp(heavy) {
      if (!this._canPlay('S03')) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(heavy ? 135 : 165, now);
      osc.frequency.exponentialRampToValueAtTime(heavy ? 40 : 52, now + 0.16);
      g.gain.setValueAtTime(heavy ? 0.55 : 0.42, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
      osc.connect(g);
      g.connect(this.master);
      osc.start(now);
      osc.stop(now + 0.2);
      this._track(osc, g);

      const wood = this.ctx.createBufferSource();
      wood.buffer = this._noiseBuffer(0.08);
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = heavy ? 520 : 840;
      const wg = this.ctx.createGain();
      wg.gain.setValueAtTime(0.32, now);
      wg.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
      wood.connect(bp);
      bp.connect(wg);
      wg.connect(this.master);
      wood.start(now);
      wood.stop(now + 0.08);
      this._track(wood, wg);
    }

    // S04 金章/画饼到账 (wobbly=true 为画饼轻微走调)
    playGold(wobbly) {
      if (!this._canPlay('S04')) return;
      const now = this.ctx.currentTime;
      const notes = wobbly ? [660, 940] : [660, 990];
      notes.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        const st = now + idx * 0.075;
        osc.frequency.setValueAtTime(freq, st);
        if (wobbly && idx === 1) {
          osc.frequency.linearRampToValueAtTime(860, st + 0.16);
        }
        g.gain.setValueAtTime(0.28, st);
        g.gain.exponentialRampToValueAtTime(0.001, st + 0.18);
        osc.connect(g);
        g.connect(this.master);
        osc.start(st);
        osc.stop(st + 0.19);
        this._track(osc, g);
      });
    }

    // S05 黄铜服务铃
    playBell() {
      if (!this._canPlay('S05')) return;
      const now = this.ctx.currentTime;
      [980, 1460, 2110].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        const amp = idx === 0 ? 0.28 : (idx === 1 ? 0.16 : 0.1);
        g.gain.setValueAtTime(amp, now);
        g.gain.exponentialRampToValueAtTime(0.0008, now + 0.48);
        osc.connect(g);
        g.connect(this.master);
        osc.start(now);
        osc.stop(now + 0.5);
        this._track(osc, g);
      });
    }

    // S06 筋膜枪 (gear2=true 二档更快更强)
    playMassageGun(gear2) {
      if (!this._canPlay('S06')) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      const lp = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(gear2 ? 96 : 78, now);
      osc.frequency.linearRampToValueAtTime(gear2 ? 84 : 62, now + 0.5);

      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(gear2 ? 22 : 16, now);
      lfoGain.gain.value = 0.14;

      lp.type = 'lowpass';
      lp.frequency.value = 320;

      g.gain.setValueAtTime(0.24, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.52);

      lfo.connect(lfoGain);
      lfoGain.connect(g.gain);
      osc.connect(lp);
      lp.connect(g);
      g.connect(this.master);

      osc.start(now);
      lfo.start(now);
      osc.stop(now + 0.54);
      lfo.stop(now + 0.54);
      this._track(osc, g);
      this._track(lfo, g);
    }

    // S07 轰隆盖楼
    playFloorUp() {
      if (!this._canPlay('S07')) return;
      const now = this.ctx.currentTime;
      const bass = this.ctx.createOscillator();
      const bg = this.ctx.createGain();
      bass.type = 'triangle';
      bass.frequency.setValueAtTime(52, now);
      bass.frequency.exponentialRampToValueAtTime(132, now + 0.48);
      bg.gain.setValueAtTime(0.38, now);
      bg.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
      bass.connect(bg);
      bg.connect(this.master);
      bass.start(now);
      bass.stop(now + 0.68);
      this._track(bass, bg);

      const n = this.ctx.createBufferSource();
      n.buffer = this._noiseBuffer(0.6);
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(220, now);
      lp.frequency.exponentialRampToValueAtTime(980, now + 0.35);
      const ng = this.ctx.createGain();
      ng.gain.setValueAtTime(0.22, now);
      ng.gain.exponentialRampToValueAtTime(0.001, now + 0.58);
      n.connect(lp);
      lp.connect(ng);
      ng.connect(this.master);
      n.start(now);
      n.stop(now + 0.6);
      this._track(n, ng);

      // 落位叮一声
      const ding = this.ctx.createOscillator();
      const dg = this.ctx.createGain();
      ding.type = 'sine';
      ding.frequency.setValueAtTime(880, now + 0.48);
      dg.gain.setValueAtTime(0.22, now + 0.48);
      dg.gain.exponentialRampToValueAtTime(0.001, now + 0.72);
      ding.connect(dg);
      dg.connect(this.master);
      ding.start(now + 0.48);
      ding.stop(now + 0.74);
      this._track(ding, dg);
    }

    // S08 员工反杀 / 揭露旧账
    playRetaliation() {
      if (!this._canPlay('S08')) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.exponentialRampToValueAtTime(72, now + 0.25);
      g.gain.setValueAtTime(0.2, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.connect(g);
      g.connect(this.master);
      osc.start(now);
      osc.stop(now + 0.29);
      this._track(osc, g);
    }
  }

  root.COMIC_AUDIO = new ComicAudio();
})(typeof window !== 'undefined' ? window : globalThis);
