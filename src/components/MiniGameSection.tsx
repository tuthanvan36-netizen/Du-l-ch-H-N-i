import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Check,
  Award,
} from 'lucide-react';
import { ASSETS, GAME_STATIONS, GameStation } from '../data/hanoiData';
import { Language, UITranslations } from '../data/translations';
import {
  WORLD_HEIGHT,
  WORLD_WIDTH,
  checkAllStampsCollected,
  computeStampReward,
  createInitialPlayer,
  findNearestStation,
  stepPlayerPhysics,
} from '../game/gameLogic';
import { drawGuideSprite } from '../game/characterSprite';
import { soundFx } from '../utils/soundFx';

export type GameScreenState = 'title' | 'playing' | 'paused' | 'victory';

interface MiniGameSectionProps {
  language: Language;
  t: UITranslations;
  requestedLandmarkId: string | null;
  onConsumeRequestedLandmark: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: (full: boolean) => void;
  autostart: boolean;
}

export function MiniGameSection({
  language,
  t,
  requestedLandmarkId,
  onConsumeRequestedLandmark,
  isFullscreen,
  onToggleFullscreen,
  autostart,
}: MiniGameSectionProps) {
  const [gameState, setGameState] = useState<GameScreenState>(autostart ? 'playing' : 'title');
  const [collectedStamps, setCollectedStamps] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [muted, setMuted] = useState(false);
  const [nearbyStation, setNearbyStation] = useState<GameStation | null>(null);
  const [activeStation, setActiveStation] = useState<GameStation | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapImgRef = useRef<HTMLImageElement | null>(null);
  const bgCacheRef = useRef<HTMLCanvasElement | null>(null);
  const bgReadyRef = useRef<boolean>(false);
  const labelWidthCacheRef = useRef<Map<string, number>>(new Map());

  // Mutable simulation refs decoupled from 60Hz React renders
  const playerRef = useRef(createInitialPlayer(500, 365));
  const keysRef = useRef<Set<string>>(new Set());
  const dpadRef = useRef({ up: false, down: false, left: false, right: false });
  const jumpQueuedRef = useRef(false);
  const gameStateRef = useRef<GameScreenState>(gameState);
  const activeStationRef = useRef<GameStation | null>(activeStation);
  const collectedRef = useRef<string[]>(collectedStamps);
  const nearbyIdRef = useRef<string | null>(null);
  const elapsedRef = useRef(0);
  const particlesRef = useRef<
    { x: number; y: number; vx: number; vy: number; life: number; color: string }[]
  >([]);

  useEffect(() => {
    gameStateRef.current = gameState;
    const bodyState =
      gameState === 'victory' ? 'gameover' : gameState;
    document.body.dataset.state = bodyState;
  }, [gameState]);

  useEffect(() => {
    activeStationRef.current = activeStation;
  }, [activeStation]);

  useEffect(() => {
    collectedRef.current = collectedStamps;
  }, [collectedStamps]);

  // Preload illustrated map backdrop and build cached offscreen background
  useEffect(() => {
    const buildBgCache = (img: HTMLImageElement | null) => {
      const off = document.createElement('canvas');
      off.width = WORLD_WIDTH;
      off.height = WORLD_HEIGHT;
      const octx = off.getContext('2d');
      if (!octx) return;

      if (img && img.complete && img.naturalWidth > 0) {
        octx.drawImage(img, 0, 0, WORLD_WIDTH, WORLD_HEIGHT);
        octx.fillStyle = 'rgba(250, 247, 242, 0.14)';
        octx.fillRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
      } else {
        octx.fillStyle = '#F3EDE3';
        octx.fillRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
      }

      // Illustrated heritage loop trail connecting stations
      octx.strokeStyle = 'rgba(168, 37, 85, 0.52)';
      octx.lineWidth = 4;
      octx.setLineDash([10, 8]);
      octx.lineCap = 'round';
      octx.beginPath();
      octx.moveTo(540, 320);
      octx.lineTo(495, 235);
      octx.lineTo(730, 175);
      octx.moveTo(495, 235);
      octx.lineTo(335, 145);
      octx.lineTo(195, 355);
      octx.lineTo(380, 455);
      octx.lineTo(540, 320);
      octx.stroke();

      bgCacheRef.current = off;
      bgReadyRef.current = true;
    };

    buildBgCache(null);
    const img = new Image();
    img.onload = () => {
      mapImgRef.current = img;
      buildBgCache(img);
    };
    img.src = ASSETS.mapCartography;
  }, []);

  const spawnBurst = useCallback((x: number, y: number, color: string, count = 14) => {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.3;
      const speed = 40 + Math.random() * 75;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 20,
        life: 0.65,
        color,
      });
    }
    if (particlesRef.current.length > 96) {
      particlesRef.current.splice(0, particlesRef.current.length - 96);
    }
  }, []);

  const startOrRestartGame = useCallback((resetAll = true) => {
    if (resetAll) {
      playerRef.current = createInitialPlayer(500, 365);
      setCollectedStamps([]);
      collectedRef.current = [];
      setScore(0);
      setElapsedSec(0);
      elapsedRef.current = 0;
      setActiveStation(null);
      setSelectedAnswer(null);
      particlesRef.current = [];
    }
    keysRef.current.clear();
    dpadRef.current = { up: false, down: false, left: false, right: false };
    setGameState('playing');
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    canvasRef.current?.focus();
  }, []);

  // Handle jump-to-station request from Landmarks or Map section
  useEffect(() => {
    if (!requestedLandmarkId) return;
    const station = GAME_STATIONS.find((s) => s.landmarkId === requestedLandmarkId);
    if (station) {
      setGameState('playing');
      setActiveStation(null);
      setSelectedAnswer(null);
      playerRef.current.targetX = station.x;
      playerRef.current.targetY = station.y + 18;
    }
    onConsumeRequestedLandmark();
  }, [requestedLandmarkId, onConsumeRequestedLandmark]);

  const openStationInteraction = useCallback((station: GameStation) => {
    keysRef.current.clear();
    dpadRef.current = { up: false, down: false, left: false, right: false };
    setActiveStation(station);
    setSelectedAnswer(null);
  }, []);

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      soundFx.muted = next;
      return next;
    });
  }, []);

  const handleCollectStamp = useCallback(() => {
    const station = activeStationRef.current;
    if (!station) return;

    const alreadyCollected = collectedRef.current.includes(station.id);
    const answeredCorrectly = selectedAnswer === station.correctIndex;
    const reward = computeStampReward(alreadyCollected, answeredCorrectly);

    if (reward > 0) {
      setScore((s) => s + reward);
    }

    const updatedStamps = alreadyCollected
      ? collectedRef.current
      : [...collectedRef.current, station.id];

    if (!alreadyCollected) {
      setCollectedStamps(updatedStamps);
      collectedRef.current = updatedStamps;
    }

    spawnBurst(station.x, station.y - 16, station.color, 18);

    if (checkAllStampsCollected(updatedStamps, GAME_STATIONS.length)) {
      soundFx.playVictory();
      setActiveStation(null);
      setSelectedAnswer(null);
      setGameState('victory');
    } else {
      soundFx.playStamp();
      setActiveStation(null);
      setSelectedAnswer(null);
    }
  }, [selectedAnswer, spawnBurst]);

  // Global keyboard bindings
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'SELECT' || target.tagName === 'TEXTAREA')) {
        return;
      }

      const code = e.code;
      const state = gameStateRef.current;

      if (state === 'title' && (code === 'Enter' || code === 'Space')) {
        // Only intercept Enter/Space when fullscreen or user is focused inside game container
        if (isFullscreen || containerRef.current?.contains(document.activeElement)) {
          e.preventDefault();
          startOrRestartGame(true);
        }
        return;
      }

      if (code === 'KeyM') {
        handleToggleMute();
        return;
      }

      if (code === 'KeyP' || code === 'Escape') {
        if (activeStationRef.current) {
          setActiveStation(null);
          setSelectedAnswer(null);
          return;
        }
        if (state === 'playing') {
          e.preventDefault();
          setGameState('paused');
        } else if (state === 'paused') {
          e.preventDefault();
          setGameState('playing');
        }
        return;
      }

      if (code === 'KeyR' && state !== 'title') {
        startOrRestartGame(true);
        return;
      }

      if (state !== 'playing') return;

      if (
        code === 'ArrowUp' ||
        code === 'ArrowDown' ||
        code === 'ArrowLeft' ||
        code === 'ArrowRight' ||
        code === 'Space'
      ) {
        if (isFullscreen || containerRef.current?.contains(document.activeElement)) {
          e.preventDefault();
        }
      }

      if (code === 'Space' && !e.repeat && !activeStationRef.current) {
        jumpQueuedRef.current = true;
      }

      if ((code === 'KeyE' || code === 'Enter') && !e.repeat && !activeStationRef.current) {
        const near = findNearestStation(playerRef.current, GAME_STATIONS);
        if (near) {
          e.preventDefault();
          openStationInteraction(near);
        }
      }

      keysRef.current.add(code);
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current.delete(e.code);
    };

    const clearInputs = () => {
      keysRef.current.clear();
      dpadRef.current = { up: false, down: false, left: false, right: false };
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', clearInputs);
    document.addEventListener('visibilitychange', clearInputs);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', clearInputs);
      document.removeEventListener('visibilitychange', clearInputs);
    };
  }, [handleToggleMute, isFullscreen, openStationInteraction, startOrRestartGame]);

  // Responsive Canvas ResizeObserver + 60Hz decoupled simulation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let lastTime = performance.now();
    let timerAccumulator = 0;

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
    };

    resizeCanvas();
    const ro = new ResizeObserver(resizeCanvas);
    ro.observe(canvas);

    const renderFrame = (now: number) => {
      const rawDt = (now - lastTime) / 1000;
      lastTime = now;
      const dt = Math.min(Math.max(rawDt, 0), 0.05);
      const timeSec = now / 1000;

      // Step simulation only in playing state
      if (gameStateRef.current === 'playing') {
        const isInteracting = activeStationRef.current !== null;
        if (!isInteracting) {
          timerAccumulator += dt;
          if (timerAccumulator >= 1) {
            const whole = Math.floor(timerAccumulator);
            timerAccumulator -= whole;
            elapsedRef.current += whole;
            setElapsedSec(elapsedRef.current);
          }
        }

        const keys = keysRef.current;
        const dpad = dpadRef.current;
        const input = {
          up: keys.has('KeyW') || keys.has('ArrowUp') || dpad.up,
          down: keys.has('KeyS') || keys.has('ArrowDown') || dpad.down,
          left: keys.has('KeyA') || keys.has('ArrowLeft') || dpad.left,
          right: keys.has('KeyD') || keys.has('ArrowRight') || dpad.right,
          run: keys.has('ShiftLeft') || keys.has('ShiftRight'),
          jumpJustPressed: jumpQueuedRef.current,
        };
        jumpQueuedRef.current = false;

        const step = stepPlayerPhysics(playerRef.current, input, dt, isInteracting);
        playerRef.current = step.player;

        if (step.jumped) {
          soundFx.playJump();
          spawnBurst(playerRef.current.x, playerRef.current.y, '#F8B8D0', 6);
        }
        if (step.landed) {
          spawnBurst(playerRef.current.x, playerRef.current.y, '#FAD9A6', 5);
        }

        const near = findNearestStation(playerRef.current, GAME_STATIONS);
        const nearId = near ? near.id : null;
        if (nearId !== nearbyIdRef.current) {
          nearbyIdRef.current = nearId;
          setNearbyStation(near);
        }
      }

      // Tick pooled particles
      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 120 * dt;
        p.life -= dt;
        if (p.life <= 0) {
          particlesRef.current.splice(i, 1);
        }
      }

      // Draw world scaled cleanly to canvas
      const scaleX = canvas.width / WORLD_WIDTH;
      const scaleY = canvas.height / WORLD_HEIGHT;
      ctx.setTransform(scaleX, 0, 0, scaleY, 0, 0);
      ctx.clearRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);

      // Background map (single cached drawImage)
      if (bgCacheRef.current && bgReadyRef.current) {
        ctx.drawImage(bgCacheRef.current, 0, 0, WORLD_WIDTH, WORLD_HEIGHT);
      } else {
        ctx.fillStyle = '#F3EDE3';
        ctx.fillRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
      }

      // Click-to-walk target marker
      if (playerRef.current.targetX !== null && playerRef.current.targetY !== null) {
        const pulse = 1 + Math.sin(timeSec * 8) * 0.15;
        ctx.save();
        ctx.strokeStyle = '#A82555';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(playerRef.current.targetX, playerRef.current.targetY, 10 * pulse, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Draw 6 Cultural Stations
      for (const st of GAME_STATIONS) {
        const collected = collectedRef.current.includes(st.id);
        const isNear = nearbyIdRef.current === st.id;
        const hoverBob = Math.sin(timeSec * 3 + st.x * 0.01) * 3;

        // Ground interaction ring
        ctx.save();
        ctx.strokeStyle = isNear ? '#A82555' : collected ? '#1F6E58' : 'rgba(38, 28, 26, 0.25)';
        ctx.lineWidth = isNear ? 3 : 1.5;
        ctx.beginPath();
        ctx.ellipse(st.x, st.y + 4, isNear ? 32 : 24, isNear ? 14 : 10, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Station wooden signboard / lotus pin
        ctx.fillStyle = collected ? '#1F6E58' : st.color;
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(st.x, st.y - 18 + hoverBob, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Inner icon (Checkmark or Star)
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 13px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(collected ? '✓' : '★', st.x, st.y - 17 + hoverBob);

        // Crisp station label below (cached width)
        const label = st.name[language];
        ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
        const cacheKey = `${language}:${st.id}`;
        let labelW = labelWidthCacheRef.current.get(cacheKey);
        if (labelW === undefined) {
          labelW = ctx.measureText(label).width;
          labelWidthCacheRef.current.set(cacheKey, labelW);
        }
        const padX = 7;
        const boxW = labelW + padX * 2;
        ctx.fillStyle = 'rgba(250, 247, 242, 0.94)';
        ctx.strokeStyle = isNear ? '#A82555' : '#D5C7B6';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(st.x - boxW / 2, st.y + 12, boxW, 20, 6);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#261C1A';
        ctx.fillText(label, st.x, st.y + 22);

        // Floating [E] prompt when character is close
        if (isNear && gameStateRef.current === 'playing' && !activeStationRef.current) {
          ctx.fillStyle = '#261C1A';
          ctx.beginPath();
          ctx.roundRect(st.x - 16, st.y - 54 + hoverBob, 32, 20, 6);
          ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.font = 'bold 11px "JetBrains Mono", monospace';
          ctx.fillText('! E', st.x, st.y - 44 + hoverBob);
        }
        ctx.restore();
      }

      // Draw Ha My animated character sprite
      drawGuideSprite(ctx, playerRef.current, timeSec);

      // Draw particles
      for (const p of particlesRef.current) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life * 1.4);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animId = requestAnimationFrame(renderFrame);
    };

    animId = requestAnimationFrame(renderFrame);
    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, [language, spawnBurst]);

  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (gameState !== 'playing' || activeStation) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const worldX = ((e.clientX - rect.left) / rect.width) * WORLD_WIDTH;
    const worldY = ((e.clientY - rect.top) / rect.height) * WORLD_HEIGHT;

    playerRef.current.targetX = worldX;
    playerRef.current.targetY = worldY;

    // If user clicks directly on a station they are already standing near, open interaction
    const clickedNear = findNearestStation({ x: worldX, y: worldY }, GAME_STATIONS, 34);
    if (clickedNear) {
      const playerNear = findNearestStation(playerRef.current, [clickedNear], 64);
      if (playerNear) {
        openStationInteraction(clickedNear);
      }
    }
  };

  const setDpadDir = (dir: 'up' | 'down' | 'left' | 'right', pressed: boolean) => {
    dpadRef.current[dir] = pressed;
  };

  const formatDuration = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const shellWrapperClass = isFullscreen
    ? 'fixed inset-0 z-50 bg-[#261C1A] flex flex-col justify-center p-2 sm:p-4'
    : 'py-14 md:py-20';

  const stageClass = isFullscreen
    ? 'relative w-full max-w-6xl mx-auto aspect-16/9 rounded-2xl overflow-hidden border-2 border-[#4A3A35] bg-[#FAF7F2] shadow-2xl'
    : 'relative w-full aspect-16/9 min-h-[340px] rounded-2xl overflow-hidden border border-[#D8CBB8] bg-[#FAF7F2] shadow-sm';

  return (
    <section id="game" className={shellWrapperClass}>
      <div className={isFullscreen ? 'w-full max-w-6xl mx-auto' : 'max-w-7xl mx-auto px-4 md:px-8'}>
        {!isFullscreen && (
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <h2
                className="font-display text-2xl md:text-4xl font-bold text-[#261C1A] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                {t.gameSectionTitle}
              </h2>
              <p className="mt-3 text-base text-[#564843] leading-relaxed">
                {t.gameSectionSubtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onToggleFullscreen(true)}
              className="px-4 py-2.5 min-h-[44px] bg-[#261C1A] hover:bg-[#3F312E] text-white text-sm font-semibold rounded-lg inline-flex items-center gap-2 self-start whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Maximize2 className="w-4 h-4" aria-hidden="true" />
              <span>{t.gameFullscreenCta}</span>
            </button>
          </div>
        )}

        <div ref={containerRef} className={stageClass} data-testid="game-stage">
          {/* Decoupled Canvas2D World */}
          <canvas
            ref={canvasRef}
            tabIndex={0}
            data-testid="hanoi-game-canvas"
            onPointerDown={handleCanvasPointerDown}
            className="w-full h-full block cursor-crosshair focus:outline-none touch-none"
          />

          {/* Compact Corner HUD Clusters (no backdrop-blur over live canvas!) */}
          {gameState !== 'title' && (
            <div className="absolute inset-0 pointer-events-none p-2.5 sm:p-4 flex flex-col justify-between">
              <div className="flex items-start justify-between gap-2">
                {/* Top-Left Cluster: Stamps & Score */}
                <div className="pointer-events-auto bg-[#FAF7F2]/95 border border-[#D8CBB8] rounded-xl px-3 py-2 shadow-sm flex items-center gap-4">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider font-semibold text-[#6B5B55]">
                      {t.gameStampsLabel}
                    </div>
                    <div
                      className="font-mono text-base sm:text-lg font-bold text-[#A82555] tabular-nums"
                      aria-label={`${t.gameStampsLabel}: ${collectedStamps.length}/${GAME_STATIONS.length}`}
                    >
                      {collectedStamps.length}/{GAME_STATIONS.length}
                    </div>
                  </div>
                  <div className="h-7 w-px bg-[#DFD4C5]" aria-hidden="true" />
                  <div>
                    <div className="text-[10px] uppercase tracking-wider font-semibold text-[#6B5B55]">
                      {t.gameScoreLabel}
                    </div>
                    <div className="font-mono text-base sm:text-lg font-bold text-[#261C1A] tabular-nums">
                      {Math.round(score)}
                    </div>
                  </div>
                  <div className="hidden sm:block h-7 w-px bg-[#DFD4C5]" aria-hidden="true" />
                  <div className="hidden sm:block">
                    <div className="text-[10px] uppercase tracking-wider font-semibold text-[#6B5B55]">
                      {t.gameTimeLabel}
                    </div>
                    <div className="font-mono text-base sm:text-lg font-semibold text-[#564843] tabular-nums">
                      {formatDuration(elapsedSec)}
                    </div>
                  </div>
                </div>

                {/* Top-Right Utility Controls */}
                <div className="pointer-events-auto flex items-center gap-1.5 bg-[#FAF7F2]/95 border border-[#D8CBB8] rounded-xl p-1 shadow-sm">
                  <button
                    type="button"
                    tabIndex={-1}
                    onClick={(e) => {
                      e.currentTarget.blur();
                      handleToggleMute();
                    }}
                    aria-label={muted ? 'Unmute audio' : 'Mute audio'}
                    className="w-10 h-10 rounded-lg hover:bg-[#EFE7DB] text-[#261C1A] flex items-center justify-center cursor-pointer"
                  >
                    {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    tabIndex={-1}
                    onClick={(e) => {
                      e.currentTarget.blur();
                      setGameState((s) => (s === 'paused' ? 'playing' : 'paused'));
                    }}
                    aria-label={gameState === 'paused' ? t.gameResumeCta : 'Pause'}
                    className="w-10 h-10 rounded-lg hover:bg-[#EFE7DB] text-[#261C1A] flex items-center justify-center cursor-pointer"
                  >
                    {gameState === 'paused' ? (
                      <Play className="w-4 h-4" />
                    ) : (
                      <Pause className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    tabIndex={-1}
                    onClick={(e) => {
                      e.currentTarget.blur();
                      startOrRestartGame(true);
                    }}
                    aria-label={t.gameRestartCta}
                    className="w-10 h-10 rounded-lg hover:bg-[#EFE7DB] text-[#261C1A] flex items-center justify-center cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                  {isFullscreen && (
                    <button
                      type="button"
                      tabIndex={-1}
                      onClick={(e) => {
                        e.currentTarget.blur();
                        onToggleFullscreen(false);
                      }}
                      aria-label={t.gameExitFullscreenCta}
                      className="w-10 h-10 rounded-lg hover:bg-[#EFE7DB] text-[#261C1A] flex items-center justify-center cursor-pointer"
                    >
                      <Minimize2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Bottom HUD: Nearby Interact Prompt + Touch D-Pad */}
              <div className="flex items-end justify-between gap-3">
                {/* Mobile / Touch D-Pad */}
                <div className="pointer-events-auto grid grid-cols-3 gap-1 w-28 sm:w-32 opacity-90">
                  <div />
                  <button
                    type="button"
                    aria-label="Move up"
                    onPointerDown={() => setDpadDir('up', true)}
                    onPointerUp={() => setDpadDir('up', false)}
                    onPointerLeave={() => setDpadDir('up', false)}
                    className="h-9 rounded-lg bg-[#FAF7F2]/95 border border-[#D8CBB8] flex items-center justify-center text-[#261C1A] active:bg-[#EFE7DB]"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <div />
                  <button
                    type="button"
                    aria-label="Move left"
                    onPointerDown={() => setDpadDir('left', true)}
                    onPointerUp={() => setDpadDir('left', false)}
                    onPointerLeave={() => setDpadDir('left', false)}
                    className="h-9 rounded-lg bg-[#FAF7F2]/95 border border-[#D8CBB8] flex items-center justify-center text-[#261C1A] active:bg-[#EFE7DB]"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Move down"
                    onPointerDown={() => setDpadDir('down', true)}
                    onPointerUp={() => setDpadDir('down', false)}
                    onPointerLeave={() => setDpadDir('down', false)}
                    className="h-9 rounded-lg bg-[#FAF7F2]/95 border border-[#D8CBB8] flex items-center justify-center text-[#261C1A] active:bg-[#EFE7DB]"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Move right"
                    onPointerDown={() => setDpadDir('right', true)}
                    onPointerUp={() => setDpadDir('right', false)}
                    onPointerLeave={() => setDpadDir('right', false)}
                    className="h-9 rounded-lg bg-[#FAF7F2]/95 border border-[#D8CBB8] flex items-center justify-center text-[#261C1A] active:bg-[#EFE7DB]"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Center Desktop Control Hint */}
                <div className="hidden lg:block text-[11px] font-medium text-[#261C1A] bg-[#FAF7F2]/90 px-3 py-1.5 rounded-lg border border-[#D8CBB8]">
                  {t.gameControlsHint}
                </div>

                {/* Bottom-Right Action Buttons (Jump + Contextual Interact) */}
                <div className="pointer-events-auto flex items-center gap-2">
                  {nearbyStation && !activeStation && (
                    <button
                      type="button"
                      onClick={() => openStationInteraction(nearbyStation)}
                      className="px-4 py-2.5 min-h-[44px] rounded-xl bg-[#A82555] hover:bg-[#8E1E4A] text-white text-xs sm:text-sm font-semibold shadow-md inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>{nearbyStation.name[language]}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      if (gameState === 'playing' && !activeStation) {
                        jumpQueuedRef.current = true;
                      }
                    }}
                    className="px-3.5 py-2.5 min-h-[44px] rounded-xl bg-[#FAF7F2]/95 border border-[#D8CBB8] hover:bg-[#EFE7DB] text-[#261C1A] text-xs font-semibold cursor-pointer"
                  >
                    Jump
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TITLE OVERLAY */}
          {gameState === 'title' && (
            <div className="absolute inset-0 bg-[#FAF7F2]/90 flex flex-col justify-between p-5 sm:p-8">
              <div className="flex-1 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 max-w-3xl mx-auto">
                <div className="w-28 h-28 sm:w-44 sm:h-44 rounded-2xl overflow-hidden border-2 border-[#E5C9D3] bg-[#FFF3F7] shrink-0 shadow-sm">
                  <img
                    src={ASSETS.mascotGuide}
                    alt="Hà My"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div className="text-center sm:text-left">
                  <h3 className="font-display text-2xl sm:text-4xl font-bold text-[#261C1A] tracking-tight">
                    {t.gameTitle}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#564843] max-w-md">
                    {t.gameSubtitle}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center justify-center sm:justify-start gap-3">
                    <button
                      type="button"
                      data-start="true"
                      onClick={() => startOrRestartGame(true)}
                      className="px-6 py-3 min-h-[46px] bg-[#A82555] hover:bg-[#8E1E4A] text-white text-sm sm:text-base font-semibold rounded-xl shadow-sm transition-colors cursor-pointer"
                    >
                      {t.gameStartCta}
                    </button>
                  </div>
                </div>
              </div>

              <div className="text-center text-xs text-[#5C4E49] pt-2">
                {t.gameControlsHint}
              </div>
            </div>
          )}

          {/* CULTURAL STATION INTERACTION & QUIZ MODAL */}
          {gameState === 'playing' && activeStation && (
            <div
              className="absolute inset-0 z-20 bg-[#261C1A]/55 flex items-center justify-center p-3 sm:p-6"
              role="dialog"
              aria-modal="true"
              aria-labelledby="station-dialog-title"
            >
              <div className="bg-[#FAF7F2] rounded-2xl border border-[#D8CBB8] max-w-xl w-full p-5 sm:p-6 shadow-xl max-h-full overflow-y-auto">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border border-[#E5C9D3] bg-[#FFF3F7] shrink-0">
                    <img
                      src={ASSETS.mascotGuide}
                      alt="Hà My"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold text-[#A82555]">
                      {activeStation.stampTitle[language]}
                    </div>
                    <h4
                      id="station-dialog-title"
                      className="font-display text-xl sm:text-2xl font-bold text-[#261C1A]"
                    >
                      {activeStation.name[language]}
                    </h4>
                    <p className="mt-2 text-xs sm:text-sm text-[#423531] leading-relaxed">
                      {activeStation.dialogue[language]}
                    </p>
                  </div>
                </div>

                {/* Cultural Mini Quiz */}
                <div className="mt-4 pt-4 border-t border-[#E5DDD0]">
                  <div className="text-xs font-semibold text-[#1F6E58] mb-1.5">
                    {t.gameQuizBonus}
                  </div>
                  <p className="text-sm font-semibold text-[#261C1A] mb-3">
                    {activeStation.question[language]}
                  </p>
                  <div className="space-y-2">
                    {activeStation.options[language].map((opt, idx) => {
                      const picked = selectedAnswer === idx;
                      const isCorrect = idx === activeStation.correctIndex;
                      let btnStyle =
                        'bg-white border-[#D8CBB8] text-[#261C1A] hover:bg-[#F3EDE3]';
                      if (selectedAnswer !== null) {
                        if (isCorrect) {
                          btnStyle = 'bg-[#E6F4EF] border-[#1F6E58] text-[#144B3C] font-semibold';
                        } else if (picked) {
                          btnStyle = 'bg-[#FCE8EE] border-[#A82555] text-[#8E1E4A]';
                        }
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={selectedAnswer !== null}
                          onClick={() => setSelectedAnswer(idx)}
                          className={`w-full text-left px-3.5 py-2.5 min-h-[42px] rounded-xl border text-xs sm:text-sm transition-colors flex items-center justify-between cursor-pointer ${btnStyle}`}
                        >
                          <span>{opt}</span>
                          {selectedAnswer !== null && isCorrect && (
                            <Check className="w-4 h-4 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {selectedAnswer !== null && (
                    <div className="mt-2.5 text-xs font-medium text-[#423531]">
                      {selectedAnswer === activeStation.correctIndex
                        ? t.gameCorrectAnswer
                        : t.gameWrongAnswer}
                    </div>
                  )}
                </div>

                <div className="mt-5 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={handleCollectStamp}
                    className="px-5 py-2.5 min-h-[44px] bg-[#A82555] hover:bg-[#8E1E4A] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
                  >
                    {t.gameCollectStamp}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* PAUSED MODAL */}
          {gameState === 'paused' && (
            <div
              className="absolute inset-0 z-20 bg-[#261C1A]/60 flex items-center justify-center p-4"
              role="dialog"
              aria-modal="true"
            >
              <div className="bg-[#FAF7F2] rounded-2xl border border-[#D8CBB8] max-w-sm w-full p-6 text-center shadow-xl">
                <h4 className="font-display text-2xl font-bold text-[#261C1A]">
                  {t.gamePausedTitle}
                </h4>
                <div className="mt-4 grid grid-cols-2 gap-3 text-center bg-[#F3EDE3] rounded-xl p-3">
                  <div>
                    <div className="text-[11px] text-[#6B5B55]">{t.gameStampsLabel}</div>
                    <div className="font-mono text-lg font-bold text-[#A82555] tabular-nums">
                      {collectedStamps.length}/{GAME_STATIONS.length}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#6B5B55]">{t.gameScoreLabel}</div>
                    <div className="font-mono text-lg font-bold text-[#261C1A] tabular-nums">
                      {Math.round(score)}
                    </div>
                  </div>
                </div>
                <div className="mt-5 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => setGameState('playing')}
                    className="w-full min-h-[44px] bg-[#A82555] hover:bg-[#8E1E4A] text-white text-sm font-semibold rounded-xl cursor-pointer"
                  >
                    {t.gameResumeCta}
                  </button>
                  <button
                    type="button"
                    onClick={() => startOrRestartGame(true)}
                    className="w-full min-h-[44px] bg-[#EFE7DB] hover:bg-[#E2D6C5] text-[#261C1A] text-sm font-semibold rounded-xl cursor-pointer"
                  >
                    {t.gameRestartCta}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* VICTORY MODAL */}
          {gameState === 'victory' && (
            <div
              className="absolute inset-0 z-20 bg-[#261C1A]/65 flex items-center justify-center p-4"
              role="dialog"
              aria-modal="true"
            >
              <div className="bg-[#FAF7F2] rounded-2xl border border-[#D8CBB8] max-w-md w-full p-6 text-center shadow-xl">
                <div className="w-12 h-12 rounded-full bg-[#E6F4EF] text-[#1F6E58] flex items-center justify-center mx-auto mb-3">
                  <Award className="w-6 h-6" />
                </div>
                <h4 className="font-display text-2xl sm:text-3xl font-bold text-[#261C1A]">
                  {t.gameVictoryTitle}
                </h4>
                <p className="mt-2 text-sm text-[#564843]">{t.gameVictorySubtitle}</p>

                <div className="mt-5 grid grid-cols-3 gap-3 bg-[#F3EDE3] rounded-xl p-3">
                  <div>
                    <div className="text-[11px] text-[#6B5B55]">{t.gameStampsLabel}</div>
                    <div className="font-mono text-lg font-bold text-[#1F6E58] tabular-nums">
                      {collectedStamps.length}/{GAME_STATIONS.length}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#6B5B55]">{t.gameScoreLabel}</div>
                    <div className="font-mono text-lg font-bold text-[#A82555] tabular-nums">
                      {Math.round(score)}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#6B5B55]">{t.gameTimeLabel}</div>
                    <div className="font-mono text-lg font-bold text-[#261C1A] tabular-nums">
                      {formatDuration(elapsedSec)}
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  <button
                    type="button"
                    data-start="true"
                    onClick={() => startOrRestartGame(true)}
                    className="px-6 py-3 min-h-[44px] bg-[#A82555] hover:bg-[#8E1E4A] text-white text-sm font-semibold rounded-xl cursor-pointer"
                  >
                    {t.gamePlayAgain}
                  </button>
                  {isFullscreen && (
                    <button
                      type="button"
                      onClick={() => onToggleFullscreen(false)}
                      className="px-5 py-3 min-h-[44px] bg-[#EFE7DB] hover:bg-[#E2D6C5] text-[#261C1A] text-sm font-semibold rounded-xl cursor-pointer"
                    >
                      {t.gameExitFullscreenCta}
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
