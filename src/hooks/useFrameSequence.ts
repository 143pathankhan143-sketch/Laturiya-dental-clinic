import { useEffect, useRef, useState } from 'react';
import {
  FRAME_SETS,
  drawToothFrame,
  type FrameSetConfig,
} from '../hero/drawToothFrame';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

/**
 * ─────────────────────────────────────────────────────────────────────────
 * FRAME SOURCE (modular) — replace procedural frames with REAL frames here.
 *
 * Everything downstream (loader, sticky scrub, lerp smoothing, canvas
 * drawing) only depends on `Blob[]` ordered frames + a FrameSetConfig.
 *
 * To use real photos/video frames later, swap `generateProceduralFrames`
 * for something like:
 *
 *   async function loadRealFrames(set, onProgress) {
 *     const urls = set.id === 'desktop' ? DESKTOP_FRAME_URLS : MOBILE_FRAME_URLS;
 *     const blobs: Blob[] = [];
 *     for (let i = 0; i < urls.length; i++) {
 *       blobs.push(await (await fetch(urls[i])).blob());
 *       onProgress((i + 1) / urls.length);
 *     }
 *     return blobs;
 *   }
 *
 * and return those blobs instead — no other file needs to change.
 * ─────────────────────────────────────────────────────────────────────────
 */

export type FrameSetId = 'desktop' | 'mobile';

export function getActiveFrameSetId(): FrameSetId {
  if (typeof window === 'undefined') return 'desktop';
  // Small screens / portrait phones get the 720x1280 set, everything else 1280x720.
  return window.matchMedia('(max-width: 767px)').matches ? 'mobile' : 'desktop';
}

function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error('Frame encode failed'))),
      'image/jpeg',
      0.85,
    );
  });
}

/**
 * Pre-generates all frames for a set with Canvas 2D, in small chunks so the
 * loader animation stays smooth. Frames are stored as compressed JPEG blobs
 * (decoded on demand + cached by the hero) to keep memory low on mobile.
 */
export async function generateProceduralFrames(
  set: FrameSetConfig,
  onProgress: (ratio: number) => void,
  isCancelled: () => boolean,
  singleRepresentativeFrame = false,
): Promise<Blob[]> {
  const canvas = document.createElement('canvas');
  canvas.width = set.width;
  canvas.height = set.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D not available');

  const blobs: Blob[] = [];
  // Reduced-motion users only ever see one settled frame — generate just that.
  const count = singleRepresentativeFrame ? 1 : set.frames;

  for (let i = 0; i < count; i++) {
    if (isCancelled()) return blobs;
    const t = singleRepresentativeFrame ? 0.86 : i / (set.frames - 1);
    drawToothFrame(ctx, set.width, set.height, t);
    blobs.push(await canvasToBlob(canvas));
    onProgress((i + 1) / count);
    // Yield to the main thread every few frames so the loader can paint.
    if (i % 4 === 3) {
      await new Promise((r) => setTimeout(r, 0));
    }
  }
  return blobs;
}

export interface FrameSequenceState {
  /** Active frame set (desktop 1280x720 or mobile 720x1280). */
  set: FrameSetConfig;
  /** Pre-generated frames, ordered 0..179 (or [representative] when reduced-motion). */
  blobs: Blob[];
  /** 0..1 generation progress for the loader. */
  progress: number;
  ready: boolean;
  error: string | null;
}

export function useFrameSequence(): FrameSequenceState {
  const reducedMotion = usePrefersReducedMotion();
  const [setId, setSetId] = useState<FrameSetId>(() => getActiveFrameSetId());
  const [blobs, setBlobs] = useState<Blob[]>([]);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const runToken = useRef(0);

  // Regenerate when the device crosses the mobile/desktop breakpoint.
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = () => setSetId(getActiveFrameSetId());
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const token = ++runToken.current;
    const set = FRAME_SETS[setId];
    let cancelled = false;
    setBlobs([]);
    setProgress(0);
    setReady(false);
    setError(null);

    generateProceduralFrames(
      set,
      (ratio) => {
        if (!cancelled && token === runToken.current) setProgress(ratio);
      },
      () => cancelled || token !== runToken.current,
      reducedMotion,
    )
      .then((frames) => {
        if (cancelled || token !== runToken.current) return;
        setBlobs(frames);
        setProgress(1);
        setReady(true);
      })
      .catch((err: unknown) => {
        if (cancelled || token !== runToken.current) return;
        setError(err instanceof Error ? err.message : 'Could not prepare the hero animation.');
      });

    return () => {
      cancelled = true;
    };
  }, [setId, reducedMotion]);

  return { set: FRAME_SETS[setId], blobs, progress, ready, error };
}
