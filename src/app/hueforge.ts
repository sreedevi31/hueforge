import { Injectable, signal } from '@angular/core';

export interface Swatch {
  hex: string;
  locked: boolean;
}

@Injectable({ providedIn: 'root' })
export class HueforgeService {
  readonly swatches = signal<Swatch[]>(this.createPalette(5));
  readonly lastCopied = signal<string | null>(null);

  /** Replaces every unlocked swatch with a new color. */
  regenerate(): void {
    this.swatches.update(list =>
      list.map(s => (s.locked ? s : { hex: this.randomColor(), locked: false }))
    );
  }

  toggleLock(index: number): void {
    this.swatches.update(list =>
      list.map((s, i) => (i === index ? { ...s, locked: !s.locked } : s))
    );
  }

  async copy(hex: string): Promise<void> {
    await navigator.clipboard.writeText(hex);
    this.lastCopied.set(hex);
    setTimeout(() => this.lastCopied.set(null), 1500);
  }

  private createPalette(count: number): Swatch[] {
    return Array.from({ length: count }, () => ({
      hex: this.randomColor(),
      locked: false,
    }));
  }

  /** Random color, with saturation and lightness kept in pleasant ranges. */
  private randomColor(): string {
    const hue = Math.floor(Math.random() * 360);
    const saturation = 55 + Math.random() * 35;
    const lightness = 35 + Math.random() * 35;
    return this.hslToHex(hue, saturation, lightness);
  }

  private hslToHex(h: number, s: number, l: number): string {
    s /= 100;
    l /= 100;
    const a = s * Math.min(l, 1 - l);
    const channel = (n: number) => {
      const k = (n + h / 30) % 12;
      const value = l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
      return Math.round(value * 255).toString(16).padStart(2, '0');
    };
    return `#${channel(0)}${channel(8)}${channel(4)}`.toUpperCase();
  }
}
