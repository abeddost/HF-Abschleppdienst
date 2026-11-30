"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type RefObject } from "react";

/*
 * The animated loops (made with the 2D studio in /aitrends-2d-studio).
 * Browsers only autoplay silent video, so every loop starts muted and plays
 * while it is on screen. Two buttons on each loop: pause/play (moving content
 * longer than 5 s must be stoppable) and sound on/off.
 * Visitors who ask for reduced motion see the still picture until they press play.
 */

function useReducedMotion() {
  return useSyncExternalStore(
    (notify) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", notify);
      return () => mq.removeEventListener("change", notify);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

function useInView(ref: RefObject<Element | null>) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      threshold: 0.25,
    });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return inView;
}

/** play state and sound shared by the buttons of one loop (or of the stage) */
function useLoopControls() {
  const still = useReducedMotion();
  const [choice, setChoice] = useState<boolean | null>(null); // the visitor's own play/pause
  const [sound, setSound] = useState(false);
  const playing = choice ?? !still;
  return {
    playing,
    sound,
    togglePlay: () => setChoice(!playing),
    toggleSound: () => {
      setSound(!sound);
      if (!sound && !playing) setChoice(true); // turning the sound on also starts the loop
    },
  };
}

/** play/pause a set of videos: only `active` plays, and only while visible */
function useLoopPlayback(
  videos: RefObject<(HTMLVideoElement | null)[]>,
  active: number,
  inView: boolean,
  playing: boolean,
  sound: boolean,
) {
  useEffect(() => {
    videos.current?.forEach((v, i) => {
      if (!v) return;
      v.muted = !sound;
      if (i === active && inView && playing) {
        v.play().catch(() => {
          // a browser that refuses sound: fall back to silent playback
          v.muted = true;
          v.play().catch(() => {});
        });
      } else v.pause();
    });
  }, [videos, active, inView, playing, sound]);
}

function Controls({
  playing,
  sound,
  togglePlay,
  toggleSound,
}: ReturnType<typeof useLoopControls>) {
  return (
    <div className="loop-controls">
      <button type="button" onClick={togglePlay} className="sound-btn" aria-label={playing ? "Animation anhalten" : "Animation abspielen"}>
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
          {playing ? (
            <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />
          ) : (
            <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />
          )}
        </svg>
      </button>
      <button type="button" onClick={toggleSound} aria-pressed={sound} className="sound-btn">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
          <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
          {sound ? (
            <path
              d="M16 8.5a4.5 4.5 0 0 1 0 7M18.5 6a8 8 0 0 1 0 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          ) : (
            <path
              d="m16.5 9.5 5 5m0-5-5 5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          )}
        </svg>
        <span>{sound ? "Ton aus" : "Ton an"}</span>
      </button>
    </div>
  );
}

type Clip = { media: string; mediaAlt: string; title: string };

/** One loop on its own (the steps on small screens). */
export function LoopVideo({ clip, className = "" }: { clip: Clip; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const inView = useInView(box);
  const controls = useLoopControls();
  useLoopPlayback(videos, 0, inView, controls.playing, controls.sound);

  return (
    <div ref={box} className={`loop ${className}`}>
      <video
        ref={(el) => {
          videos.current[0] = el;
        }}
        src={`${clip.media}.mp4`}
        poster={`${clip.media}.webp`}
        muted
        loop
        playsInline
        preload="none"
        aria-label={clip.mediaAlt}
      />
      <Controls {...controls} />
    </div>
  );
}

/**
 * The big screen next to the road on wide screens: shows the loop of the step
 * the tow truck has reached (Effects announces it with a "road:active" event).
 */
export function StepStage({ clips }: { clips: readonly Clip[] }) {
  const box = useRef<HTMLDivElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const inView = useInView(box);
  const [active, setActive] = useState(0);
  const controls = useLoopControls();
  useLoopPlayback(videos, active, inView, controls.playing, controls.sound);

  useEffect(() => {
    const on = (e: Event) => setActive((e as CustomEvent<number>).detail);
    document.addEventListener("road:active", on);
    return () => document.removeEventListener("road:active", on);
  }, []);

  return (
    <div ref={box} className="loop stage">
      {clips.map((clip, i) => (
        <video
          key={clip.media}
          ref={(el) => {
            videos.current[i] = el;
          }}
          src={`${clip.media}.mp4`}
          poster={`${clip.media}.webp`}
          muted
          loop
          playsInline
          preload={i === 0 ? "metadata" : "none"}
          aria-label={clip.mediaAlt}
          aria-hidden={i !== active}
          data-on={i === active ? "" : undefined}
        />
      ))}
      <p className="stage-chip" aria-live="polite">
        <span className="tabular-nums">
          {active + 1}/{clips.length}
        </span>
        {clips[active].title}
      </p>
      <Controls {...controls} />
    </div>
  );
}
