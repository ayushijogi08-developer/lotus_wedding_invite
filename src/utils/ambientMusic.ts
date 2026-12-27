// Plays /music.mp3 if present in /public/music.mp3 with a smooth fade-in.
// Pauses automatically when the browser tab is hidden and resumes when visible.
// If the file is missing or blocked, stays silent without errors.

class AmbientWeddingAudio {
  private audioEl: HTMLAudioElement | null = null;
  private muted = false;
  private playing = false;
  private pausedByVisibility = false;
  private fadeTimer: number | null = null;
  private visibilityListenerAttached = false;

  private attachVisibilityListener() {
    if (this.visibilityListenerAttached || typeof document === 'undefined') return;
    this.visibilityListenerAttached = true;

    document.addEventListener('visibilitychange', () => {
      if (!this.audioEl) return;

      if (document.hidden) {
        if (!this.audioEl.paused) {
          this.pausedByVisibility = true;
          this.audioEl.pause();
        }
      } else if (this.pausedByVisibility && !this.muted) {
        this.pausedByVisibility = false;
        const p = this.audioEl.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {});
        }
      }
    });
  }

  start(fadeDurationMs = 2000) {
    this.attachVisibilityListener();
    if (this.playing) return;
    this.playing = true;

    try {
      const audio = new Audio('/music.mp3');
      audio.loop = true;
      audio.volume = 0;
      audio.preload = 'auto';
      audio.addEventListener('error', () => {
        this.audioEl = null;
      });

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            this.audioEl = audio;
            if (document.hidden) {
              this.pausedByVisibility = true;
              audio.pause();
              return;
            }
            if (!this.muted) {
              const targetVol = 0.35;
              const intervalMs = 100;
              const steps = Math.max(1, Math.round(fadeDurationMs / intervalMs));
              const stepDelta = targetVol / steps;
              let vol = 0;

              if (this.fadeTimer !== null) {
                window.clearInterval(this.fadeTimer);
              }

              this.fadeTimer = window.setInterval(() => {
                if (!this.audioEl || this.muted) {
                  if (this.fadeTimer !== null) {
                    window.clearInterval(this.fadeTimer);
                    this.fadeTimer = null;
                  }
                  return;
                }
                vol = Math.min(targetVol, +(vol + stepDelta).toFixed(4));
                this.audioEl.volume = vol;
                if (vol >= targetVol && this.fadeTimer !== null) {
                  window.clearInterval(this.fadeTimer);
                  this.fadeTimer = null;
                }
              }, intervalMs);
            }
          })
          .catch(() => {
            this.audioEl = null;
          });
      } else {
        this.audioEl = audio;
      }
    } catch {
      this.audioEl = null;
    }
  }

  toggleMute(): boolean {
    this.muted = !this.muted;
    if (!this.playing && !this.muted) {
      this.start(2000);
    }
    if (this.audioEl) {
      this.audioEl.muted = this.muted;
      this.audioEl.volume = this.muted ? 0 : 0.35;
      if (!this.muted && this.audioEl.paused && !document.hidden) {
        this.pausedByVisibility = false;
        this.audioEl.play().catch(() => {});
      }
    }
    return this.muted;
  }

  isMuted(): boolean {
    return this.muted;
  }

  stop() {
    if (this.fadeTimer !== null) {
      window.clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
    if (this.audioEl) {
      this.audioEl.pause();
      this.audioEl = null;
    }
    this.playing = false;
    this.pausedByVisibility = false;
  }
}

export const ambientAudio = new AmbientWeddingAudio();
