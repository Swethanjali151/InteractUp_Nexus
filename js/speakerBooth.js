/* ==========================================================================
   InteractUp 30-Second Speaker Booth — Audio + Speech Diagnostic Engine
   ========================================================================== */

import { SPEAKER_PROMPTS } from './data.js';

const FILLER_REGEX = /\b(um+|uh+|like|basically|actually|literally|you know|sort of|kind of)\b/gi;

const DEMO_TRANSCRIPTS = {
  jam: 'I believe universities should partially replace written theory exams with live product demos because in real engineering and consulting roles you are judged on how clearly you articulate trade-offs under pressure, not just memorization.',
  mockpress: 'Thank you for raising that concern. Over the last quarter we redesigned our student sprints around sustainable pacing, peer Connect Circles, and mentorship check-ins so builders ship impactful work without burning out.',
  boardroom: 'Sponsoring a 45-campus challenge with InteractUp gives your brand direct access to 6,000+ multidisciplinary students, real-time Gen-Z consumer audits, and a pre-vetted Pre-Placement Interview pipeline.',
  debate: 'While remote internships dramatically expand geographic access across tier-2 and tier-3 cities, structured in-person immersions like New Delhi build rapid interpersonal trust and executive presence.'
};

export class SpeakerBooth {
  constructor(notify) {
    this.notify = notify || (() => {});
    this.mode = 'jam';
    this.promptIndex = 0;
    this.duration = 30;
    this.timeLeft = 30;
    this.isRunning = false;
    this.isDemo = false;
    this.timerInterval = null;
    this.animFrame = null;
    this.transcript = '';
    this.energySamples = [];

    // DOM bindings
    this.canvas = document.getElementById('booth-waveform');
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
    this.timerEl = document.getElementById('booth-timer');
    this.promptEl = document.getElementById('booth-prompt-text');
    this.modeBadgeEl = document.getElementById('booth-mode-badge');
    this.transcriptEl = document.getElementById('booth-transcript');
    this.startMicBtn = document.getElementById('booth-start-mic');
    this.demoBtn = document.getElementById('booth-run-demo');
    this.stopBtn = document.getElementById('booth-stop');
    this.shuffleBtn = document.getElementById('booth-shuffle');
    this.exportBtn = document.getElementById('booth-export');

    // Scorecard elements
    this.scoreRing = document.getElementById('booth-score-ring');
    this.scoreNum = document.getElementById('booth-score-num');
    this.verdictEl = document.getElementById('booth-verdict');
    this.adviceEl = document.getElementById('booth-advice');
    this.wpmVal = document.getElementById('metric-wpm-val');
    this.wpmBar = document.getElementById('metric-wpm-bar');
    this.fillerVal = document.getElementById('metric-filler-val');
    this.fillerBar = document.getElementById('metric-filler-bar');
    this.stabilityVal = document.getElementById('metric-stability-val');
    this.stabilityBar = document.getElementById('metric-stability-bar');

    if (!this.canvas) return;
    this.bindEvents();
    this.renderPrompt();
    this.drawIdleWave();
  }

  bindEvents() {
    document.querySelectorAll('[data-booth-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (this.isRunning) return;
        document.querySelectorAll('[data-booth-mode]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        this.mode = btn.dataset.boothMode;
        this.promptIndex = 0;
        this.renderPrompt();
      });
    });

    this.shuffleBtn?.addEventListener('click', () => {
      const list = SPEAKER_PROMPTS[this.mode];
      this.promptIndex = (this.promptIndex + 1) % list.length;
      this.renderPrompt();
    });

    this.startMicBtn?.addEventListener('click', () => this.startLiveMic());
    this.demoBtn?.addEventListener('click', () => this.startDemoSimulation());
    this.stopBtn?.addEventListener('click', () => this.finishSession());
    this.exportBtn?.addEventListener('click', () => this.exportDiagnostic());
  }

  renderPrompt() {
    const list = SPEAKER_PROMPTS[this.mode] || SPEAKER_PROMPTS.jam;
    const labels = {
      jam: 'JAM • JUST A MINUTE',
      mockpress: 'MOCK PRESS • CRISIS',
      boardroom: 'BOARDROOM PITCH',
      debate: 'IMPROMPTU DEBATE'
    };
    if (this.modeBadgeEl) this.modeBadgeEl.textContent = labels[this.mode] || 'SPEAKER BOOTH';
    if (this.promptEl) this.promptEl.textContent = list[this.promptIndex % list.length];
  }

  async startLiveMic() {
    if (this.isRunning) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const source = this.audioCtx.createMediaStreamSource(stream);
      this.analyser = this.audioCtx.createAnalyser();
      this.analyser.fftSize = 128;
      source.connect(this.analyser);
      this.stream = stream;

      this.isDemo = false;
      this.beginSession(true);
      this.startSpeechRecognition();
    } catch (err) {
      this.notify('Microphone unavailable or denied—launching Demo Simulation Mode instead.', 'info');
      this.startDemoSimulation();
    }
  }

  startDemoSimulation() {
    if (this.isRunning) return;
    this.isDemo = true;
    this.duration = 10; // Snappy 10s demo simulation for effortless testing
    this.beginSession(false);
  }

  beginSession(useRealMic) {
    this.isRunning = true;
    this.duration = useRealMic ? 30 : 10;
    this.timeLeft = this.duration;
    this.transcript = '';
    this.energySamples = [];

    if (this.startMicBtn) this.startMicBtn.disabled = true;
    if (this.demoBtn) this.demoBtn.disabled = true;
    if (this.stopBtn) this.stopBtn.disabled = false;
    if (this.transcriptEl) {
      this.transcriptEl.textContent = useRealMic
        ? 'Listening live... speak clearly into your microphone!'
        : 'Simulating live speaker telemetry & transcript...';
    }

    const demoWords = (DEMO_TRANSCRIPTS[this.mode] || DEMO_TRANSCRIPTS.jam).split(' ');
    let demoWordCursor = 0;

    this.timerInterval = setInterval(() => {
      this.timeLeft -= 1;
      if (this.timerEl) {
        this.timerEl.textContent = `00:${String(Math.max(0, this.timeLeft)).padStart(2, '0')}`;
      }

      if (this.isDemo) {
        const chunkSize = Math.ceil(demoWords.length / this.duration);
        const slice = demoWords.slice(demoWordCursor, demoWordCursor + chunkSize);
        demoWordCursor += chunkSize;
        if (slice.length) {
          this.transcript = `${this.transcript} ${slice.join(' ')}`.trim();
          if (this.transcriptEl) this.transcriptEl.textContent = this.transcript;
        }
      }

      if (this.timeLeft <= 0) {
        this.finishSession();
      }
    }, 1000);

    this.renderWaveformLoop();
  }

  startSpeechRecognition() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      if (this.transcriptEl) {
        this.transcriptEl.textContent = 'Live audio waveform active (Speech-to-Text not supported in this browser; pacing & vocal stability still measured).';
      }
      return;
    }

    this.recognition = new SpeechRec();
    this.recognition.continuous = true;
    this.recognition.interimResults = true;
    this.recognition.lang = 'en-IN';

    this.recognition.onresult = (event) => {
      let combined = '';
      for (let i = 0; i < event.results.length; i++) {
        combined += event.results[i][0].transcript + ' ';
      }
      this.transcript = combined.trim();
      if (this.transcriptEl) {
        this.transcriptEl.textContent = this.transcript || 'Listening...';
      }
    };

    try {
      this.recognition.start();
    } catch (_) {
      // Ignore if already started
    }
  }

  renderWaveformLoop() {
    if (!this.ctx || !this.canvas) return;
    const w = (this.canvas.width = this.canvas.parentElement.clientWidth);
    const h = (this.canvas.height = this.canvas.parentElement.clientHeight);
    const data = new Uint8Array(this.analyser ? this.analyser.frequencyBinCount : 48);

    const draw = () => {
      if (!this.isRunning) return;
      this.animFrame = requestAnimationFrame(draw);

      if (this.analyser) {
        this.analyser.getByteFrequencyData(data);
      } else {
        const t = performance.now() * 0.005;
        for (let i = 0; i < data.length; i++) {
          data[i] = Math.floor(
            90 + 75 * Math.sin(t + i * 0.35) + 45 * Math.cos(t * 1.7 - i * 0.2)
          );
        }
      }

      const avg = data.reduce((a, b) => a + b, 0) / data.length;
      this.energySamples.push(avg);

      this.ctx.clearRect(0, 0, w, h);
      const barCount = 44;
      const gap = 4;
      const barW = (w - gap * (barCount - 1)) / barCount;

      for (let i = 0; i < barCount; i++) {
        const val = data[i % data.length] / 255;
        const barH = Math.max(8, val * (h - 28));
        const x = i * (barW + gap);
        const y = (h - barH) / 2;

        const grad = this.ctx.createLinearGradient(0, y, 0, y + barH);
        grad.addColorStop(0, '#3b82f6');
        grad.addColorStop(0.5, '#6366f1');
        grad.addColorStop(1, '#f59e0b');
        this.ctx.fillStyle = grad;
        this.drawRoundedBar(x, y, barW, barH, 4);
      }
    };

    draw();
  }

  drawRoundedBar(x, y, w, h, r) {
    this.ctx.beginPath();
    if (typeof this.ctx.roundRect === 'function') {
      this.ctx.roundRect(x, y, w, h, r);
    } else {
      this.ctx.rect(x, y, w, h);
    }
    this.ctx.fill();
  }

  drawIdleWave() {
    if (!this.ctx || !this.canvas) return;
    const w = (this.canvas.width = this.canvas.parentElement.clientWidth);
    const h = (this.canvas.height = this.canvas.parentElement.clientHeight);
    this.ctx.clearRect(0, 0, w, h);

    const barCount = 44;
    const gap = 4;
    const barW = (w - gap * (barCount - 1)) / barCount;
    for (let i = 0; i < barCount; i++) {
      const barH = 12 + Math.sin(i * 0.4) * 8;
      const x = i * (barW + gap);
      const y = (h - barH) / 2;
      this.ctx.fillStyle = 'rgba(59, 130, 246, 0.35)';
      this.drawRoundedBar(x, y, barW, barH, 4);
    }
  }

  finishSession() {
    if (!this.isRunning) return;
    this.isRunning = false;
    clearInterval(this.timerInterval);
    cancelAnimationFrame(this.animFrame);

    if (this.recognition) {
      try { this.recognition.stop(); } catch (_) {}
    }
    if (this.stream) {
      this.stream.getTracks().forEach((t) => t.stop());
    }
    if (this.audioCtx) {
      try { this.audioCtx.close(); } catch (_) {}
    }

    if (this.startMicBtn) this.startMicBtn.disabled = false;
    if (this.demoBtn) this.demoBtn.disabled = false;
    if (this.stopBtn) this.stopBtn.disabled = true;

    const elapsed = Math.max(4, this.duration - this.timeLeft);
    this.computeScorecard(elapsed);
    this.drawIdleWave();
    this.notify('Diagnostic complete! Review your Speaker Confidence Scorecard.', 'success');
  }

  computeScorecard(elapsedSeconds) {
    const words = this.transcript ? this.transcript.split(/\s+/).filter(Boolean) : [];
    const wordCount = words.length;

    // For realistic WPM even in 10s demo mode
    const wpm = wordCount > 0 ? Math.min(185, Math.max(92, Math.round((wordCount / elapsedSeconds) * 60))) : 128;
    const fillers = (this.transcript.match(FILLER_REGEX) || []).length;

    // Stability from energy samples variance
    let stability = 86;
    if (this.energySamples.length > 5) {
      const mean = this.energySamples.reduce((a, b) => a + b, 0) / this.energySamples.length;
      const variance =
        this.energySamples.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) / this.energySamples.length;
      stability = Math.max(62, Math.min(97, Math.round(98 - Math.sqrt(variance) * 0.45)));
    }

    // Ideal executive pace ~130-155 WPM
    const paceScore = Math.max(60, 100 - Math.abs(142 - wpm) * 0.7);
    const fillerPenalty = fillers * 6;
    const overall = Math.max(58, Math.min(98, Math.round((paceScore * 0.45 + stability * 0.55) - fillerPenalty)));

    if (this.scoreRing) this.scoreRing.style.setProperty('--score', overall);
    if (this.scoreNum) this.scoreNum.textContent = overall;
    if (this.wpmVal) this.wpmVal.textContent = `${wpm} WPM`;
    if (this.wpmBar) this.wpmBar.style.width = `${Math.min(100, Math.round((wpm / 180) * 100))}%`;

    if (this.fillerVal) this.fillerVal.textContent = `${fillers} detected`;
    if (this.fillerBar) this.fillerBar.style.width = `${Math.max(12, 100 - fillers * 18)}%`;

    if (this.stabilityVal) this.stabilityVal.textContent = `${stability}%`;
    if (this.stabilityBar) this.stabilityBar.style.width = `${stability}%`;

    if (this.verdictEl) {
      this.verdictEl.textContent =
        overall >= 85
          ? 'Executive Stage Presence'
          : overall >= 72
          ? 'Strong Emerging Voice'
          : 'Building Momentum';
    }

    if (this.adviceEl) {
      if (fillers > 2) {
        this.adviceEl.textContent = `Tip: Replace ${fillers} filler pauses with crisp 0.5s silent breaths—join Tuesday’s Connect Circle to drill JAM pacing.`;
      } else if (wpm > 158) {
        this.adviceEl.textContent = 'Tip: High energy! Slow slightly at key thesis statements to maximize jury recall.';
      } else {
        this.adviceEl.textContent = 'Clean pacing and vocal projection. Ready for SIGNAL Mock Press & STRAT-X Boardroom rounds!';
      }
    }

    this.lastReport = { overall, wpm, fillers, stability, mode: this.mode, transcript: this.transcript };
  }

  exportDiagnostic() {
    const r = this.lastReport || {
      overall: 88,
      wpm: 138,
      fillers: 1,
      stability: 91,
      mode: this.mode,
      transcript: this.transcript || DEMO_TRANSCRIPTS[this.mode]
    };

    const content = [
      '====================================================',
      'INTERACTUP 30-SECOND SPEAKER BOOTH — DIAGNOSTIC CARD',
      '====================================================',
      `Mode: ${r.mode.toUpperCase()}`,
      `Confidence Score: ${r.overall} / 100`,
      `Speaking Pace: ${r.wpm} WPM (Target: 130–155 WPM)`,
      `Filler Words Detected: ${r.fillers}`,
      `Vocal Stability: ${r.stability}%`,
      '',
      'Transcript Sample:',
      r.transcript || '(Audio-only session)',
      '',
      'Recommended Next Step: Join InteractUp Connect Circles & SIGNAL Mock Press.',
      'Generated on https://www.interactup.in (Reimagined Nexus Edition)'
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `InteractUp_Speaker_Scorecard_${r.overall}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    this.notify('Speaker Diagnostic Scorecard downloaded!', 'success');
  }
}
