import { useEffect, useRef } from 'react';
import { useManorStore } from '@/stores/useManorStore';

/**
 * Generates a subtle, soothing ambient Cotswold breeze soundscape via Web Audio API
 * when `soundEnabled` is toggled on by the user.
 */
export function useManorAmbience() {
  const soundEnabled = useManorStore((s) => s.soundEnabled);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    if (!soundEnabled) {
      if (gainRef.current && ctxRef.current) {
        gainRef.current.gain.setTargetAtTime(0, ctxRef.current.currentTime, 0.25);
      }
      return;
    }

    if (!ctxRef.current) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = new AudioCtx();
      const bufferSize = ctx.sampleRate * 2;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = data[i]!;
        data[i]! *= 0.8;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 340;

      const gain = ctx.createGain();
      gain.gain.value = 0.001;

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start();

      ctxRef.current = ctx;
      gainRef.current = gain;
    }

    if (ctxRef.current.state === 'suspended') {
      void ctxRef.current.resume();
    }
    if (gainRef.current) {
      gainRef.current.gain.setTargetAtTime(0.06, ctxRef.current.currentTime, 0.4);
    }
  }, [soundEnabled]);

  useEffect(() => {
    return () => {
      if (ctxRef.current) {
        void ctxRef.current.close();
      }
    };
  }, []);
}
