import { useState, useRef } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';

export default function MusicToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);
  const gainNodeRef = useRef<GainNode | null>(null);

  const startSynth = () => {
    try {
      // 1. Initialize Audio Context
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;

      // 2. Main Gain Output Node and lowpass filter
      const mainGain = ctx.createGain();
      mainGain.gain.setValueAtTime(0, ctx.currentTime);
      gainNodeRef.current = mainGain;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(600, ctx.currentTime);

      // Connect main path: Oscs -> Filter -> Gain -> Destination
      filter.connect(mainGain);
      mainGain.connect(ctx.destination);

      // 3. Synthesize a warm ambient Minor 7th chord (C2, G2, C3, Eb3, G3)
      const pitches = [65.41, 98.00, 130.81, 155.56, 196.00]; // frequencies in Hz
      const oscNodes: OscillatorNode[] = [];

      pitches.forEach((frequency, index) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();

        // Stagger types for texture warmth
        osc.type = index % 2 === 0 ? 'sawtooth' : 'triangle';
        osc.frequency.setValueAtTime(frequency, ctx.currentTime);

        // Subtly detune to create lush chorus-like phase beats
        osc.detune.setValueAtTime((Math.random() - 0.5) * 15, ctx.currentTime);

        // Reduce individual gain to avoid clipping
        oscGain.gain.setValueAtTime(0.08 / pitches.length, ctx.currentTime);

        // LFO mod for spatial movement
        const waveShaper = ctx.createOscillator();
        const waveScale = ctx.createGain();
        waveShaper.frequency.setValueAtTime(0.15 + Math.random() * 0.1, ctx.currentTime);
        waveScale.gain.setValueAtTime(25, ctx.currentTime);
        waveShaper.connect(waveScale);
        waveScale.connect(osc.detune);

        waveShaper.start();
        osc.connect(oscGain);
        oscGain.connect(filter);
        osc.start();

        oscNodes.push(osc);
      });

      // Modulate lowpass filter cutoffs via main LFO
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.setValueAtTime(0.05, ctx.currentTime); // very slow sweep
      lfoGain.gain.setValueAtTime(250, ctx.currentTime); // sweep range
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start();

      oscillatorsRef.current = oscNodes;

      // Fade in smoothly
      mainGain.gain.linearRampToValueAtTime(0.4, ctx.currentTime + 3);
      setIsPlaying(true);
    } catch (err) {
      console.error('Failed to boot generative sound context:', err);
    }
  };

  const stopSynth = () => {
    if (gainNodeRef.current && audioCtxRef.current) {
      const ctx = audioCtxRef.current;
      const gainNode = gainNodeRef.current;
      
      // Fade out smoothly
      gainNode.gain.cancelScheduledValues(ctx.currentTime);
      gainNode.gain.setValueAtTime(gainNode.gain.value, ctx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.5);

      setTimeout(() => {
        try {
          oscillatorsRef.current.forEach(osc => {
            try { osc.stop(); } catch(e) {}
          });
          if (ctx.state !== 'closed') {
            ctx.close();
          }
        } catch (e) {
          console.error('Context teardown err:', e);
        }
        oscillatorsRef.current = [];
        audioCtxRef.current = null;
        gainNodeRef.current = null;
        setIsPlaying(false);
      }, 1600);
    }
  };

  const handleToggle = () => {
    if (isPlaying) {
      stopSynth();
    } else {
      startSynth();
    }
  };

  return (
    <button
      id="ambient-sound-toggle"
      onClick={handleToggle}
      className="fixed bottom-6 left-6 z-40 flex items-center gap-2.5 px-3.5 py-2 rounded-full glass-panel hover:border-emerald-500/30 transition-all text-xs text-gray-400 hover:text-emerald-400 font-mono"
      title="Toggle Generative Ambient Soundscape"
    >
      <div className="relative flex items-center justify-center w-5 h-5">
        {isPlaying ? (
          <>
            <Volume2 className="w-4 h-4 text-emerald-400 animate-pulse" />
            {/* Pulsing Wave indicator */}
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400/20 animate-ping" />
          </>
        ) : (
          <VolumeX className="w-4 h-4 text-gray-500" />
        )}
      </div>

      <div className="flex flex-col items-start leading-none gap-0.5">
        <span className="text-[9px] text-gray-500 uppercase font-mono">Ambient Core</span>
        <span className="font-semibold text-[10px] uppercase">
          {isPlaying ? 'Synthesizing...' : 'Sinth drone'}
        </span>
      </div>

      {isPlaying && (
        <div className="flex items-end gap-0.5 h-2 ">
          <span className="w-0.5 bg-emerald-400 rounded-full animate-[bounce_1s_infinite_100ms]" style={{ height: '60%' }} />
          <span className="w-0.5 bg-emerald-400 rounded-full animate-[bounce_1s_infinite_400ms]" style={{ height: '30%' }} />
          <span className="w-0.5 bg-emerald-400 rounded-full animate-[bounce_1s_infinite_200ms]" style={{ height: '80%' }} />
        </div>
      )}
    </button>
  );
}
