"use client";

import { useState, useEffect, FormEvent } from "react";
import StarryFireworks from "@/components/StarryFireworks";
import AwardIntro from "@/components/AwardIntro";

interface StatItem {
  number: string;
  label: string;
}

interface CastMember {
  name: string;
  role: string;
  photo?: string;
  badge?: string;
  quote: string;
}

interface PolaroidPhoto {
  src?: string;
  caption: string;
  note?: string;
}

interface WishItem {
  name: string;
  text: string;
}

const STATS_2026: StatItem[] = [
  { number: "0", label: "Wacana yang Berhasil Jadi 🗿" },
  { number: "∞", label: "Jam Gibah & Deep Talk 🌙" },
  { number: "9999+", label: "Foto Aib Tersimpan Aman 📸" },
  { number: "-10%", label: "Selalu Ada Pas Lagi Butuh 💫" },
];

const THE_CAST: CastMember[] = [
  {
    name: "Gazha",
    role: "Si Paling Gaming Addict",
    photo: "/assets/photos/cast1.jpg",
    quote: "Main game dulu, baru mikirin hidup.",
  },
  {
    name: "Zio",
    role: "Si Paling males discord",
    photo: "/assets/photos/cast2.jpg",
    quote: "Zzz...",
  },
  {
    name: "Aurell",
    role: "Paling nyebelin",
    photo: "/assets/photos/cast3.jpg",
    quote: "Tiba-tiba muncul, tiba-tiba hilang.",
  },
  {
    name: "Yasmin",
    role: "Si Paling Ramah",
    photo: "none",
    quote: "Always helpful and kind to everyone.",
  },
  {
    name: "Yoko",
    role: "Friend",
    photo: "none",
    quote: "Funny and supportive friend.",
  },
  {
    name: "Quena",
    role: "Random friend i meet in 2026",
    photo: "none",
    quote: "gtw mau bilang apa",
  },
];

const PHOTO_DUMP: PolaroidPhoto[] = [
  { src: "/assets/photos/dump1.jpg", caption: "Random photo dump from 2026 📸" },
  { src: "/assets/photos/dump2.jpg", caption: "Memories from our adventures together 🌄" },
  { src: "/assets/photos/dump3.jpg", caption: "Nice dumpp photo of us 😎" },
  { src: "/assets/photos/dump4.jpg", caption: "Photo gabut di 2026 😅" },
];

const INITIAL_WISHES: WishItem[] = [];
const STORAGE_KEY = "2026_friends_wishes";

function isValidWishList(data: unknown): data is WishItem[] {
  return (
    Array.isArray(data) &&
    data.every(
      (item) =>
        typeof item === "object" &&
        item !== null &&
        typeof (item as WishItem).name === "string" &&
        typeof (item as WishItem).text === "string"
    )
  );
}

function CastAvatar({ member }: { member: CastMember }) {
  const [failed, setFailed] = useState<boolean>(false);
  const validPhoto = member.photo && member.photo !== "none";

  if (!validPhoto || failed) {
    return null;
  }

  return (
    <img
      src={member.photo}
      alt={member.name}
      className="cast-avatar"
      onError={() => setFailed(true)}
    />
  );
}

function PolaroidMedia({ photo }: { photo: PolaroidPhoto }) {
  const [failed, setFailed] = useState<boolean>(false);
  const validPhoto = photo.src && photo.src !== "none";

  if (!validPhoto || failed) {
    return null;
  }

  return (
    <img
      src={photo.src}
      alt={photo.caption}
      onError={() => setFailed(true)}
    />
  );
}

export default function Home() {
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [introRunKey, setIntroRunKey] = useState<number>(0);
  const [wishes, setWishes] = useState<WishItem[]>(INITIAL_WISHES);
  const [hasLoadedStorage, setHasLoadedStorage] = useState<boolean>(false);
  const [name, setName] = useState<string>("");
  const [wishText, setWishText] = useState<string>("");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved !== null) {
        const parsed: unknown = JSON.parse(saved);
        if (isValidWishList(parsed)) {
          setWishes(parsed);
        }
      }
    } catch {
      // Abaikan jika JSON rusak atau localStorage tidak tersedia
    } finally {
      setHasLoadedStorage(true);
    }
  }, []);

  const saveWishes = (nextWishes: WishItem[]) => {
    setWishes(nextWishes);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextWishes));
    } catch {
      // Abaikan jika gagal menyimpan ke localStorage
    }
  };

  const handleAddWish = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanText = wishText.trim();
    if (!cleanName || !cleanText) return;

    const updatedWishes: WishItem[] = [
      { name: cleanName, text: cleanText },
      ...wishes,
    ];
    saveWishes(updatedWishes);
    setName("");
    setWishText("");
  };

  const handleDeleteWish = (indexToRemove: number) => {
    const filtered = wishes.filter((_, idx) => idx !== indexToRemove);
    saveWishes(filtered);
  };
  const handleReplayIntro = () => {
    setShowIntro(true);
    setIntroRunKey((prev) => prev + 1);
  }
  return (
    <>
      {showIntro && (
        <AwardIntro
          key={introRunKey}
          onFinish={() => setShowIntro(false)}
        />
      )}

      <StarryFireworks />

      <main className="wrapper">
        {/* HERO SECTION */}
        <section className="hero">
          <p className="eyebrow">✦ 2026 FRIENDS WRAPPED ✦</p>
          <h1 className="hero-title">A Year Written in Pages</h1>
          <p className="hero-subtitle">
            364 days fully with a lot of stories, laughter, and memories. Here's a little recap of our journey together in 2026.
            Here's for my people!!
          </p>
          <span className="hint-badge">
            ✨ Scroll ke bawah untuk lebih lanjut ✨
          </span>
          <button
            type="button"
            className="replay-intro-btn"
            onClick={handleReplayIntro}
          >
            ▶ Putar Ulang Intro & Awards
          </button>
        </section>

        {/* 1. STATISTIK 2026 */}
        <section className="section">
          <div className="section-header">
            <p className="eyebrow">Cerita wrapped dalam angka</p>
            <h2 className="section-title">2026 Journey</h2>
          </div>
          <div className="stats-grid">
            {STATS_2026.map((item, idx) => (
              <div className="stat-card" key={idx}>
                <span className="stat-number">{item.number}</span>
                <span className="stat-label">{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 2. THE CAST */}
        <section className="section">
          <div className="section-header">
            <p className="eyebrow">BINTANG UTAMA</p>
            <h2 className="section-title">The Cast</h2>
          </div>
          <div className="cast-grid">
            {THE_CAST.map((member, idx) => (
              <div className="cast-card" key={idx}>
                <CastAvatar member={member} />
                <div>
                  <span className="cast-role">{member.role}</span>
                </div>
                <h3 className="cast-name">{member.name}</h3>
                <p className="cast-quote">{member.quote}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. POLAROID PHOTO DUMP */}
        <section className="section">
          <div className="section-header">
            <p className="eyebrow">GALERI TERSIMPAN</p>
            <h2 className="section-title">Photo Dump</h2>
          </div>
          <div className="polaroid-grid">
            {PHOTO_DUMP.map((photo, idx) => (
              <div className="polaroid" key={idx}>
                <PolaroidMedia photo={photo} />
                <p className="polaroid-caption">{photo.caption}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. WISH FOR NEXT YEAR (WISH WALL) */}
        <section className="section">
          <div className="section-header">
            <p className="eyebrow">HARAPAN UNTUK 2027</p>
            <h2 className="section-title">Wish Wall</h2>
          </div>

          <form className="wish-form" onSubmit={handleAddWish}>
            <input
              type="text"
              placeholder="Namamu..."
              className="wish-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <textarea
              rows={3}
              placeholder="Tulis harapanmu buat circle ini di tahun depan..."
              className="wish-textarea"
              value={wishText}
              onChange={(e) => setWishText(e.target.value)}
              required
            />
            <button type="submit" className="wish-btn">
              ✨ Send your wish ✨
            </button>
          </form>
          <div className="wish-wall-grid">
            {hasLoadedStorage && wishes.length === 0 ? (
              <p className="wish-empty-note">
                Belum ada wish yang masuk. Jadilah yang pertama menulis harapan untuk 2027!
              </p>
            ) : (
              wishes.map((w, idx) => (
                <div className="wish-note" key={`${w.name}-${idx}`}>
                  <p>“{w.text}”</p>
                  <div className="wish-note-footer">
                    <span className="wish-author">— {w.name}</span>
                    <button
                      type="button"
                      className="wish-delete-btn"
                      onClick={() => handleDeleteWish(idx)}
                      aria-label={`Hapus wish dari ${w.name}`}
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* 6. CLOSING PAGE */}
        <footer className="closing">
          <p className="eyebrow">✦ TERIMA KASIH UNTUK 2026 ✦</p>
          <h2 className="closing-title">"New year, new life, same problem"</h2>
          <p className="closing-text">
            Thanks to all of you for being part of this journey. Here's to more laughter, memories, and adventures in 2027!
            Wishes the best for all of us, and may our friendship continue to shine bright like the stars above.
          </p>
        </footer>
      </main>
    </>
  );
}