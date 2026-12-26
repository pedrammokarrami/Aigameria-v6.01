/**
 * Procedural 3D Spatial Soundscape & Voice Assistant Engine
 * Uses Web Audio API (zero external audio files) to synthesize:
 * 1. R&D Lab Cooling System Hum (scales with active workstations & build state)
 * 2. Mechanical Keyboard Typing & Startup Workspace Activity (scales with spawned agents)
 * 3. Pneumatic Door Slide & Holographic Construction Pulses
 * 4. Web Speech API Text-to-Speech & Speech-to-Text for Laya and Specialist Agents
 */

class PetrosSpatialSoundEngine {
  private ctx: AudioContext | null = null;
  private isEnabled = false;
  private humGain: GainNode | null = null;
  private humFilter: BiquadFilterNode | null = null;
  private typingTimerId: number | null = null;
  private activeAgentCount = 1;
  private isProjectBuilding = false;

  public isAudioEnabled(): boolean {
    return this.isEnabled;
  }

  public toggleAudio(): boolean {
    if (this.isEnabled) {
      this.disableAudio();
      return false;
    } else {
      this.enableAudio();
      return true;
    }
  }

  public enableAudio(): void {
    if (typeof window === 'undefined') return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
        this.setupCoolingHumNodes();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      this.isEnabled = true;
      this.updateHumGain();
      this.startTypingScheduler();
    } catch {
      this.isEnabled = false;
    }
  }

  public disableAudio(): void {
    this.isEnabled = false;
    if (this.humGain && this.ctx) {
      this.humGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.15);
    }
    if (this.typingTimerId !== null && typeof window !== 'undefined') {
      window.clearTimeout(this.typingTimerId);
      this.typingTimerId = null;
    }
  }

  public updateWorkspaceState(agentCount: number, isBuilding: boolean): void {
    const prevCount = this.activeAgentCount;
    this.activeAgentCount = Math.max(1, agentCount);
    this.isProjectBuilding = isBuilding;

    if (this.isEnabled) {
      this.updateHumGain();
      if (agentCount > prevCount) {
        this.playDoorPneumaticChime();
      }
    }
  }

  private setupCoolingHumNodes(): void {
    if (!this.ctx) return;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.value = 56; // Warm server/cooling base hum
    osc2.type = 'triangle';
    osc2.frequency.value = 112.4; // Subtle harmonic

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 155;
    filter.Q.value = 1.2;

    const gain = this.ctx.createGain();
    gain.gain.value = 0.0001;

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    osc1.start();
    osc2.start();

    this.humFilter = filter;
    this.humGain = gain;
  }

  private updateHumGain(): void {
    if (!this.ctx || !this.humGain || !this.humFilter) return;
    if (!this.isEnabled) {
      this.humGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.2);
      return;
    }

    // Scale cooling hum subtly with number of active workstations and build intensity
    const baseLevel = 0.014 + (this.activeAgentCount - 1) * 0.006;
    const buildBoost = this.isProjectBuilding ? 0.012 : 0;
    const targetGain = Math.min(baseLevel + buildBoost, 0.048);

    const targetCutoff =
      140 + (this.activeAgentCount - 1) * 28 + (this.isProjectBuilding ? 55 : 0);

    this.humGain.gain.setTargetAtTime(targetGain, this.ctx.currentTime, 0.35);
    this.humFilter.frequency.setTargetAtTime(targetCutoff, this.ctx.currentTime, 0.35);
  }

  private startTypingScheduler(): void {
    if (typeof window === 'undefined') return;
    if (this.typingTimerId !== null) {
      window.clearTimeout(this.typingTimerId);
    }

    const scheduleNextKey = () => {
      if (!this.isEnabled || !this.ctx) return;

      this.triggerMechanicalKeystroke();

      // Typing cadence increases when more specialists are in the room or building
      const speedFactor =
        (this.activeAgentCount >= 2 ? 1.85 : 0.75) *
        (this.isProjectBuilding ? 1.75 : 1.0);
      const minDelay = Math.max(55, Math.round(160 / speedFactor));
      const maxDelay = Math.max(130, Math.round(480 / speedFactor));
      const nextMs = minDelay + Math.random() * (maxDelay - minDelay);

      this.typingTimerId = window.setTimeout(scheduleNextKey, nextMs);
    };

    this.typingTimerId = window.setTimeout(scheduleNextKey, 250);
  }

  /**
   * Synthesizes a subtle, tactile mechanical keyboard switch click
   */
  private triggerMechanicalKeystroke(): void {
    if (!this.ctx || !this.isEnabled) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const panner = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;

    // Vary pitch per agent keystroke
    const baseFreq = 1450 + Math.random() * 850;
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(280, now + 0.018);

    const volume = (this.isProjectBuilding ? 0.018 : 0.01) * (0.7 + Math.random() * 0.6);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);

    if (panner) {
      // Pan across the room workstations (-0.55 to +0.55)
      panner.pan.value = (Math.random() - 0.5) * 1.1;
      osc.connect(gain);
      gain.connect(panner);
      panner.connect(this.ctx.destination);
    } else {
      osc.connect(gain);
      gain.connect(this.ctx.destination);
    }

    osc.start(now);
    osc.stop(now + 0.024);
  }

  /**
   * Subtle pneumatic air-lock chime when automatic studio doors slide open
   */
  public playDoorPneumaticChime(): void {
    if (!this.ctx || !this.isEnabled) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(640, now + 0.18);

    gain.gain.setValueAtTime(0.022, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.25);
  }

  public toggle(): boolean {
    return this.toggleAudio();
  }

  public playDoorChime(): void {
    this.playDoorPneumaticChime();
  }

  /**
   * Subtle crystalline pulse during first-time Holographic Room Construction
   */
  public playHologramPulse(_progress?: number): void {
    if (!this.ctx || !this.isEnabled) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.25);

    gain.gain.setValueAtTime(0.02, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.32);
  }

  /**
   * Speaks agent explanation aloud using browser SpeechSynthesis
   */
  public speakText(text: string, _lang = 'fa-IR', onEnd?: () => void): void {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      onEnd?.();
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = _lang || 'fa-IR';
      utterance.rate = 1.02;
      utterance.pitch = 1.0;
      utterance.onend = () => onEnd?.();
      utterance.onerror = () => onEnd?.();
      window.speechSynthesis.speak(utterance);
    } catch {
      onEnd?.();
    }
  }

  public stopSpeech(): void {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
    }
  }
}

export const soundEngine = new PetrosSpatialSoundEngine();

export function speakText(
  text: string,
  lang = 'fa-IR',
  onEnd?: () => void
): void {
  soundEngine.speakText(text, lang, onEnd);
}

export function stopSpeech(): void {
  soundEngine.stopSpeech();
}

