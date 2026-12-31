"use client";

import {
    useEffect,
    useState,
    useCallback,
    useRef,
    ChangeEvent,
} from "react";

interface AwardIntroProps {
    onFinish: () => void;
}

interface AwardSlide {
    category: string;
    winner: string;
    note: string;
    photo?: string;
    badge: string;
}

const INTRO_VIDEO_SRC = "/assets/video/award-intro.mp4";

const AWARD_SLIDES: AwardSlide[] = [
    {
        category: "Most gaming addict",
        winner: "Gazha",
        photo: "/assets/photos/cast1.jpg",
        badge: "🌙",
        note: "Selalu siap main game dan paling nyebelin",
    },
    {
        category: "Most unexpected & mysterious",
        winner: "ZIO",
        photo: "/assets/photos/cast2.jpg",
        badge: "⚡",
        note: "Paling susah dihubungi, tapi selalu ada pas dibutuhin",
    },
    {
        category: "Most ramah & tidak sombong",
        winner: "Yasmin",
        photo: "/assets/photos/cast4.jpg",
        badge: "✨",
        note: "Selalu siap bantu temen-temen dan paling ramah",
    },
    {
        category: "Most mysterious student ig",
        winner: "Aurell",
        photo: "/assets/photos/cast3.jpg",
        badge: "💫",
        note: "Paling nyebelin, tapi paling seru di grup",
    },
    {
        category: "Most travel enthusiast",
        winner: "Zidan",
        photo: "/assets/photos/cast5.jpg",
        badge: "🔊",
        note: "Paling sering travelling, kadang mysteriouss",
    },
    {
        category: "Most mysterious & unpredictable",
        winner: "Lakei",
        photo: "/assets/photos/cast6.jpg",
        badge: "🌟",
        note: "Paling mysterious di grup",
    },
    {
        category: "Most helpful & supportive",
        winner: "Yoko",
        photo: "/assets/photos/cast7.jpg",
        badge: "🌌",
        note: "Funny and supportive friend",
    },
    {
        category: "Most unexpected",
        winner: "Quena",
        photo: "/assets/photos/cast8.jpg",
        badge: "🌈",
        note: "Selalu ada kejutan dan paling unexpected",
    }

];

const AUTO_ADVANCE_MS = 5000;

export default function AwardIntro({ onFinish }: AwardIntroProps) {
    const videoRef = useRef<HTMLVideoElement | null>(null);

    const [videoDone, setVideoDone] = useState<boolean>(false);
    const [isPlaying, setIsPlaying] = useState<boolean>(true);
    const [isMuted, setIsMuted] = useState<boolean>(true);
    const [volume, setVolume] = useState<number>(0.8);

    const [currentIndex, setCurrentIndex] = useState<number>(0);
    const [exiting, setExiting] = useState<boolean>(false);
    const [imgError, setImgError] = useState<boolean>(false);

    useEffect(() => {
        setImgError(false);
    }, [currentIndex]);

    useEffect(() => {
        if (videoDone) return;
        const vid = videoRef.current;
        if (!vid) return;

        vid.volume = volume;
        vid.muted = isMuted;

        const playPromise = vid.play();
        if (playPromise && typeof playPromise.catch === "function") {
            playPromise.catch(() => {
                setIsPlaying(false);
            });
        }
    }, [videoDone, isMuted, volume]);

    const togglePlay = () => {
        const vid = videoRef.current;
        if (!vid) return;

        if (vid.paused) {
            vid
                .play()
                .then(() => setIsPlaying(true))
                .catch(() => { });
        } else {
            vid.pause();
            setIsPlaying(false);
        }
    };

    const toggleMute = () => {
        const vid = videoRef.current;
        const nextMuted = !isMuted;
        setIsMuted(nextMuted);

        if (vid) {
            vid.muted = nextMuted;
            if (!nextMuted && vid.volume === 0) {
                vid.volume = 0.8;
                setVolume(0.8);
            }
        }
    };

    const handleVolumeChange = (e: ChangeEvent<HTMLInputElement>) => {
        const nextVol = Number(e.target.value);
        setVolume(nextVol);
        const shouldMute = nextVol === 0;
        setIsMuted(shouldMute);

        if (videoRef.current) {
            videoRef.current.volume = nextVol;
            videoRef.current.muted = shouldMute;
        }
    };

    const finishIntro = useCallback(() => {
        setExiting(true);
        window.setTimeout(() => {
            onFinish();
        }, 500);
    }, [onFinish]);

    const handleCardClick = () => {
        if (exiting || !videoDone) return;
        if (currentIndex < AWARD_SLIDES.length - 1) {
            setCurrentIndex((prev) => prev + 1);
        } else {
            finishIntro();
        }
    };

    useEffect(() => {
        if (!videoDone || exiting) return;

        const timer = window.setTimeout(() => {
            if (currentIndex < AWARD_SLIDES.length - 1) {
                setCurrentIndex((prev) => prev + 1);
            } else {
                finishIntro();
            }
        }, AUTO_ADVANCE_MS);

        return () => {
            window.clearTimeout(timer);
        };
    }, [videoDone, currentIndex, exiting, finishIntro]);

    const currentAward = AWARD_SLIDES[currentIndex];
    const hasPhoto =
        Boolean(currentAward.photo) &&
        currentAward.photo !== "none" &&
        !imgError;

    return (
        <div className={`award-intro ${exiting ? "is-exiting" : ""}`}>
            <div className="award-spotlight" />

            {!videoDone ? (
                <div className="award-video-stage">
                    <div className="award-video-topbar">
                        <span className="award-kicker show">✦ OPENING VIDEO ✦</span>
                        <button
                            type="button"
                            className="skip-intro-btn"
                            onClick={() => setVideoDone(true)}
                        >
                            Lewati Video →
                        </button>
                    </div>

                    <video
                        ref={videoRef}
                        className="award-intro-video"
                        src={INTRO_VIDEO_SRC}
                        autoPlay
                        playsInline
                        muted={isMuted}
                        onPlay={() => setIsPlaying(true)}
                        onPause={() => setIsPlaying(false)}
                        onEnded={() => setVideoDone(true)}
                        onError={() => setVideoDone(true)}
                    />

                    <div className="award-video-controls">
                        <button
                            type="button"
                            className="video-ctrl-btn"
                            onClick={togglePlay}
                        >
                            {isPlaying ? "⏸ Pause" : "▶ Play"}
                        </button>

                        <button
                            type="button"
                            className="video-ctrl-btn"
                            onClick={toggleMute}
                        >
                            {isMuted || volume === 0 ? "🔇 Unmute" : "🔊 Mute"}
                        </button>

                        <label className="video-volume-wrap">
                            <span className="video-volume-label">
                                {Math.round((isMuted ? 0 : volume) * 100)}%
                            </span>
                            <input
                                type="range"
                                min={0}
                                max={1}
                                step={0.05}
                                value={isMuted ? 0 : volume}
                                onChange={handleVolumeChange}
                                aria-label="Atur volume video"
                                className="video-volume-slider"
                            />
                        </label>
                    </div>
                </div>
            ) : (
                <>
                    <div className="award-top-bar">
                        <div className="award-progress-track">
                            {AWARD_SLIDES.map((slide, idx) => {
                                const isDone = idx < currentIndex;
                                const isActive = idx === currentIndex;
                                return (
                                    <div key={slide.category} className="award-progress-segment">
                                        <div
                                            className={`award-progress-fill ${isDone ? "is-done" : isActive ? "is-active" : ""
                                                }`}
                                            style={
                                                isActive
                                                    ? { animationDuration: `${AUTO_ADVANCE_MS}ms` }
                                                    : undefined
                                            }
                                        />
                                    </div>
                                );
                            })}
                        </div>

                        <button
                            type="button"
                            className="skip-intro-btn"
                            onClick={finishIntro}
                        >
                            Masuk ke Wrapped →
                        </button>
                    </div>

                    <div className="award-single-stage">
                        <p className="award-kicker show">✦ 2026 FRIENDS AWARDS ✦</p>

                        <button
                            type="button"
                            key={currentIndex}
                            className="award-single-card"
                            onClick={handleCardClick}
                            aria-label={`Kartu award ${currentAward.category} untuk ${currentAward.winner}. Klik untuk lanjut.`}
                        >
                            {hasPhoto && (
                                <div className="award-photo-frame">
                                    <img
                                        key={currentIndex}
                                        src={currentAward.photo}
                                        alt={currentAward.winner}
                                        className="award-photo"
                                        onError={() => setImgError(true)}
                                    />
                                    <span className="award-photo-badge" aria-hidden="true">
                                        {currentAward.badge}
                                    </span>
                                </div>
                            )}

                            <span className="award-single-category">
                                {currentAward.category}
                            </span>
                            <h2 className="award-single-winner">{currentAward.winner}</h2>
                            <p className="award-single-note">{currentAward.note}</p>

                            <span className="award-tap-hint">
                                {currentIndex < AWARD_SLIDES.length - 1
                                    ? `Pencet kartu untuk lanjut (${currentIndex + 1}/${AWARD_SLIDES.length}) • Auto 5 detik`
                                    : "Pencet kartu untuk mulai Wrapped • Auto 5 detik"}
                            </span>
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}