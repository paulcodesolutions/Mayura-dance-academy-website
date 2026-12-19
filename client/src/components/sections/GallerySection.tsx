'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Play, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { academyConfig } from '@/data/academyConfig';

type PhotoFilter = 'All Photos' | 'Stage' | 'Awards';

export function GallerySection() {
  const [photoFilter, setPhotoFilter] = useState<PhotoFilter>('All Photos');
  const [slideIndex, setSlideIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  const touchStartX = useRef<number | null>(null);
  const slideTouchStartX = useRef<number | null>(null);

  const imageItems = useMemo(() => {
    const allImages = academyConfig.gallery.filter((i) => i.type === 'image');
    if (photoFilter === 'Awards') {
      return allImages.filter((i) => i.danceForm === 'Awards & Honors');
    }
    if (photoFilter === 'Stage') {
      return allImages.filter((i) => i.danceForm !== 'Awards & Honors');
    }
    return allImages;
  }, [photoFilter]);

  const videoItems = useMemo(
    () => academyConfig.gallery.filter((i) => i.type === 'video'),
    []
  );

  // Auto-move image slides left-to-right every 3 seconds unless lightbox is open
  useEffect(() => {
    if (lightboxIndex !== null || imageItems.length <= 1) return;
    const timer = setInterval(() => {
      setSlideIndex((idx) => (idx + 1) % imageItems.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [lightboxIndex, imageItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((idx) => (idx === null ? null : (idx + 1) % imageItems.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((idx) =>
          idx === null ? null : (idx - 1 + imageItems.length) % imageItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, imageItems.length]);

  const activeLightboxItem = lightboxIndex !== null ? imageItems[lightboxIndex] : null;
  const safeSlideIndex = imageItems.length > 0 ? slideIndex % imageItems.length : 0;
  const currentSlide = imageItems[safeSlideIndex];

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX;
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null || imageItems.length <= 1) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      if (delta < 0) {
        setLightboxIndex((idx) => (idx === null ? null : (idx + 1) % imageItems.length));
      } else {
        setLightboxIndex((idx) =>
          idx === null ? null : (idx - 1 + imageItems.length) % imageItems.length
        );
      }
    }
    touchStartX.current = null;
  }

  return (
    <section id="gallery" className="py-20 sm:py-28 px-4 sm:px-6 bg-stage-surface">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Part 1: Photo Slideshow (Left-to-Right Moving Slides) */}
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-stage-gold font-semibold">
                Performances & Recitals
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mt-2 text-stage-ivory">
                Stage Gallery
              </h2>
            </div>

            {/* Filter Tabs: All Photos / Stage / Awards */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter stage photos">
              {(['All Photos', 'Stage', 'Awards'] as const).map((tab) => (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={photoFilter === tab}
                  onClick={() => {
                    setPhotoFilter(tab);
                    setSlideIndex(0);
                    setLightboxIndex(null);
                  }}
                  className={`px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition ${
                    photoFilter === tab
                      ? 'bg-stage-gold text-stage-bg font-bold shadow-lg'
                      : 'bg-stage-card text-stage-muted border border-white/10 hover:text-stage-ivory'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {currentSlide && (
            <div className="space-y-4">
              <div
                className="relative rounded-2xl overflow-hidden border border-stage-border bg-stage-card shadow-2xl"
                onTouchStart={(e) => {
                  slideTouchStartX.current = e.touches[0].clientX;
                }}
                onTouchEnd={(e) => {
                  if (slideTouchStartX.current === null || imageItems.length <= 1) return;
                  const delta = e.changedTouches[0].clientX - slideTouchStartX.current;
                  if (Math.abs(delta) > 45) {
                    setSlideIndex((idx) =>
                      delta < 0
                        ? (idx + 1) % imageItems.length
                        : (idx - 1 + imageItems.length) % imageItems.length
                    );
                  }
                  slideTouchStartX.current = null;
                }}
              >
                <div className="relative w-full aspect-[4/3] sm:aspect-[16/9] bg-black overflow-hidden">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.button
                      key={currentSlide.id}
                      type="button"
                      onClick={() => setLightboxIndex(safeSlideIndex)}
                      initial={{ x: '-100%', opacity: 0.4 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: '100%', opacity: 0.4 }}
                      transition={{ duration: 0.55, ease: 'easeInOut' }}
                      className="absolute inset-0 w-full h-full focus:outline-none focus:ring-2 focus:ring-stage-gold"
                      aria-label={`Open ${currentSlide.title} in fullscreen`}
                    >
                      <img
                        src={currentSlide.url}
                        alt={currentSlide.title}
                        className="w-full h-full object-contain"
                      />
                    </motion.button>
                  </AnimatePresence>
                </div>

                {imageItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setSlideIndex(
                          (idx) => (idx - 1 + imageItems.length) % imageItems.length
                        )
                      }
                      aria-label="Previous slide"
                      className="absolute left-3 top-1/2 -translate-y-1/2 z-10 p-2.5 sm:p-3 rounded-full bg-black/70 border border-stage-gold/40 text-stage-ivory hover:bg-stage-gold hover:text-stage-bg transition shadow-lg"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSlideIndex((idx) => (idx + 1) % imageItems.length)}
                      aria-label="Next slide"
                      className="absolute right-3 top-1/2 -translate-y-1/2 z-10 p-2.5 sm:p-3 rounded-full bg-black/70 border border-stage-gold/40 text-stage-ivory hover:bg-stage-gold hover:text-stage-bg transition shadow-lg"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}

                <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-white/10">
                  <div>
                    <span className="text-[11px] uppercase tracking-widest text-stage-saffron font-semibold">
                      {currentSlide.danceForm} • Photo
                    </span>
                    <p className="text-sm sm:text-base font-medium text-stage-ivory mt-0.5">
                      {currentSlide.title}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-xs font-semibold text-stage-gold">
                      {safeSlideIndex + 1} / {imageItems.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(safeSlideIndex)}
                      className="px-3.5 py-1.5 rounded-full border border-stage-gold/40 text-xs font-semibold text-stage-gold hover:bg-stage-gold hover:text-stage-bg transition"
                    >
                      Fullscreen
                    </button>
                  </div>
                </div>
              </div>

              {/* Thumbnail Strip */}
              {imageItems.length > 1 && (
                <div className="flex gap-2.5 overflow-x-auto pb-2">
                  {imageItems.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      aria-label={`View slide ${idx + 1}: ${item.title}`}
                      className={`relative w-20 h-14 sm:w-24 sm:h-16 rounded-xl overflow-hidden border-2 shrink-0 transition ${
                        idx === safeSlideIndex
                          ? 'border-stage-gold scale-105 shadow-lg'
                          : 'border-white/15 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={item.url}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Part 2: Separated Performance Videos (Click to Play) */}
        <div className="space-y-6 pt-4 border-t border-white/10">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-stage-gold font-semibold">
              Recital Clips
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold mt-1 text-stage-ivory">
              Performance Videos
            </h3>
            <p className="text-xs sm:text-sm text-stage-muted mt-1">
              Click any video below to play.
            </p>
          </div>

          {videoItems.length === 0 ? (
            <div className="rounded-2xl border border-stage-border bg-stage-card p-10 text-center text-sm text-stage-muted">
              Performance videos coming soon.
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {videoItems.map((vid) => {
                const isPlaying = playingVideoId === vid.id;
                return (
                  <div
                    key={vid.id}
                    className="rounded-2xl overflow-hidden border border-stage-border bg-stage-card shadow-xl"
                  >
                    <div className="relative aspect-video bg-black">
                      {isPlaying ? (
                        <video
                          src={vid.url}
                          poster={vid.thumbnailUrl}
                          controls
                          autoPlay
                          playsInline
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        <button
                          type="button"
                          onClick={() => setPlayingVideoId(vid.id)}
                          aria-label={`Play video: ${vid.title}`}
                          className="group relative w-full h-full block focus:outline-none focus:ring-2 focus:ring-stage-gold"
                        >
                          <img
                            src={vid.thumbnailUrl || '/images/gallery/academy-stage-5.jpg'}
                            alt={vid.title}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                          />
                          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                            <span className="w-14 h-14 rounded-full bg-stage-gold text-stage-bg flex items-center justify-center shadow-xl group-hover:scale-110 transition">
                              <Play className="w-6 h-6 fill-current ml-0.5" />
                            </span>
                          </div>
                        </button>
                      )}
                    </div>
                    <div className="p-4">
                      <span className="text-[10px] uppercase tracking-widest text-stage-saffron font-semibold">
                        {vid.danceForm} • Video
                      </span>
                      <p className="text-sm text-stage-ivory mt-1">{vid.title}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Photo Lightbox with Next / Previous, Close, Keyboard & Mobile Touch Swipe */}
      {activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <X className="w-6 h-6" />
          </button>

          {imageItems.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((idx) =>
                    idx === null ? null : (idx - 1 + imageItems.length) % imageItems.length
                  )
                }
                aria-label="Previous item"
                className="absolute left-3 sm:left-6 p-3 rounded-full bg-white/10 text-white hover:bg-stage-gold hover:text-stage-bg transition"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((idx) => (idx === null ? null : (idx + 1) % imageItems.length))
                }
                aria-label="Next item"
                className="absolute right-3 sm:right-6 p-3 rounded-full bg-white/10 text-white hover:bg-stage-gold hover:text-stage-bg transition"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <div className="max-w-5xl w-full flex flex-col items-center gap-4">
            <img
              src={activeLightboxItem.url}
              alt={activeLightboxItem.title}
              className="w-full max-h-[78vh] object-contain rounded-xl"
            />
            <div className="text-center">
              <span className="text-xs uppercase tracking-widest text-stage-gold">
                {activeLightboxItem.danceForm} • {(lightboxIndex ?? 0) + 1} / {imageItems.length}
              </span>
              <p className="text-base text-stage-ivory mt-1">{activeLightboxItem.title}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
