import {useEffect, useRef, useState} from 'react';
import {ChevronLeft, ChevronRight, X} from 'lucide-react';
import type {PolaroidPhoto} from '../data/greetingConfig';
import {wrapSlideIndex} from '../utils/greeting';

interface PolaroidGalleryProps {
  photos: PolaroidPhoto[];
  visible: boolean;
}

/**
 * แกลเลอรีโพลารอยด์รวมรูปศิลปินที่ชอบ
 * รองรับการปัดซ้าย-ขวา (Swipe/Scroll) อย่างนุ่มนวลบนมือถือ และจัดวางแบบบอร์ดสตูดิโอบนหน้าจอใหญ่
 */
export function PolaroidGallery({photos, visible}: PolaroidGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});
  const railRef = useRef<HTMLDivElement>(null);

  const handleImageError = (id: string) => {
    setFailedIds((prev) => ({...prev, [id]: true}));
  };

  const scrollToSlide = (targetIndex: number) => {
    const wrapped = wrapSlideIndex(targetIndex, 0, photos.length);
    setActiveIndex(wrapped);
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.querySelector<HTMLElement>(`[data-slide-index="${wrapped}"]`);
    if (card) {
      card.scrollIntoView({behavior: 'smooth', inline: 'center', block: 'nearest'});
    }
  };

  // อัปเดตจุดบอกตำแหน่งเมื่อผู้ใช้ปัดดูรูปบนมือถือ
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    const handleScroll = () => {
      const center = rail.scrollLeft + rail.clientWidth / 2;
      let closestIdx = 0;
      let closestDist = Number.POSITIVE_INFINITY;
      const cards = rail.querySelectorAll<HTMLElement>('[data-slide-index]');
      cards.forEach((card) => {
        const idx = Number(card.dataset.slideIndex ?? '0');
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const dist = Math.abs(cardCenter - center);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });
      setActiveIndex(closestIdx);
    };

    rail.addEventListener('scroll', handleScroll, {passive: true});
    return () => rail.removeEventListener('scroll', handleScroll);
  }, [visible]);

  // รองรับปุ่มคีย์บอร์ดเมื่อเปิดดูรูปเต็มจอ
  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : wrapSlideIndex(prev, 1, photos.length)));
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev === null ? null : wrapSlideIndex(prev, -1, photos.length)));
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, photos.length]);

  if (!visible) {
    return null;
  }

  const activeLightboxPhoto = lightboxIndex !== null ? photos[lightboxIndex] : null;

  return (
    <section
      id="polaroid-gallery-section"
      aria-label="แกลเลอรีรูปโพลารอยด์"
      className="animate-card-rise relative mx-auto w-full max-w-[1040px] px-4 pt-6 pb-12 sm:px-6 sm:pt-10 sm:pb-16"
    >
      {/* หัวข้อส่วนโพลารอยด์แบบเรียบหรู */}
      <div className="mb-8 text-center sm:mb-12">
        <p className="text-[12px] tracking-[0.2em] text-[#9E6A78]">
          ความทรงจำดีๆ · แผ่นภาพที่ชอบ
        </p>
        <h2 className="font-serif-editorial mt-2 text-[clamp(1.7rem,3.4vw,2.25rem)] font-medium tracking-tight text-[#3F3538]">
          Polaroid Collection
        </h2>
        <div className="mx-auto mt-3 h-[1px] w-14 bg-[#E6C5CE]" aria-hidden="true" />
      </div>

      {/* บนมือถือ: เลื่อนซ้าย-ขวาแบบนุ่มนวล (Swipe) / บนเดสก์ท็อป: จัดวางบนบอร์ดอย่างมีสไตล์ */}
      <div
        ref={railRef}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-7 pt-5 pb-6 sm:mx-0 sm:px-4 md:grid md:grid-cols-2 md:gap-8 md:overflow-visible md:px-0 lg:grid-cols-4 lg:items-start lg:gap-6"
      >
        {photos.map((photo, index) => {
          const isFailed = Boolean(failedIds[photo.id]);
          const numberLabel = String(index + 1).padStart(2, '0');
          const verticalOffsetClass = index % 2 === 1 ? 'lg:mt-6' : 'lg:mt-0';

          return (
            <article
              key={photo.id}
              data-slide-index={index}
              className={`group relative w-[76vw] max-w-[290px] shrink-0 snap-center md:w-full md:max-w-none ${verticalOffsetClass}`}
            >
              {/* เทปกระดาษสีชมพูอ่อนแปะหัวโพลารอยด์ */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 left-1/2 z-20 h-6 w-16 -translate-x-1/2 border border-[#EBD1D8]/80 bg-[#FCECF0]/90"
                style={{
                  transform: `translateX(-50%) rotate(${index % 2 === 0 ? -3 : 4}deg)`,
                }}
              />

              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`เปิดดูรูปโพลารอยด์ที่ ${index + 1}: ${photo.caption}`}
                className="polaroid-shadow relative block w-full cursor-pointer border border-[#EEDCE1] bg-[#FFFDFD] p-3 pb-5 text-left transition-all duration-300 ease-out hover:z-10 hover:-translate-y-1.5 hover:!rotate-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B86B7F] focus-visible:ring-offset-2 active:scale-[0.98]"
                style={{
                  transform: `rotate(${photo.tiltDeg}deg)`,
                }}
              >
                {/* พื้นที่รูปภาพ (ทรงสี่เหลี่ยมจัตุรัสแบบโพลารอยด์คลาสสิก รองรับทั้งภาพแนวตั้งและแนวนอน) */}
                <div className="relative aspect-square w-full overflow-hidden border border-[#F2E5E8] bg-[#FAF0F2]">
                  {isFailed ? (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#FFF5F7] to-[#F3DDE3] p-4 text-center">
                      <span className="font-serif-editorial text-2xl text-[#B86B7F]">
                        {numberLabel}
                      </span>
                      <span className="mt-1 text-xs text-[#7E5D66]">
                        แตะเพื่อเปลี่ยนลิงก์รูปภาพ
                      </span>
                    </div>
                  ) : (
                    <img
                      src={photo.imageUrl}
                      alt={photo.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(photo.id)}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      style={{objectPosition: photo.objectPosition ?? '50% 28%'}}
                    />
                  )}
                </div>

                {/* คำบรรยายใต้โพลารอยด์ */}
                <div className="mt-3.5 px-1">
                  <p className="font-hand text-[13.5px] leading-relaxed text-[#4C3E42]">
                    {photo.caption}
                  </p>
                  <div className="mt-2 flex items-center justify-between text-[11px] tabular-nums text-[#9B7982]">
                    <span>Fig. {numberLabel}</span>
                    <span>01.01.27</span>
                  </div>
                </div>
              </button>
            </article>
          );
        })}
      </div>

      {/* ปุ่มเลื่อนซ้าย-ขวาและจุดบอกตำแหน่งบนมือถือ */}
      <div className="mt-1 flex items-center justify-center gap-3 md:hidden">
        <button
          type="button"
          onClick={() => scrollToSlide(activeIndex - 1)}
          aria-label="ดูรูปก่อนหน้า"
          className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-[#E7C9D1] bg-[#FFFDFD] text-[#9A596B] transition-colors hover:bg-[#FFF2F5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B86B7F]"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-1.5" aria-label="ตำแหน่งรูปโพลารอยด์">
          {photos.map((photo, idx) => (
            <button
              key={`dot-${photo.id}`}
              type="button"
              onClick={() => scrollToSlide(idx)}
              aria-label={`ไปยังรูปที่ ${idx + 1}`}
              aria-current={idx === activeIndex ? 'true' : undefined}
              className="flex h-8 w-5 cursor-pointer items-center justify-center focus:outline-none"
            >
              <span
                className={`block h-[6px] rounded-full transition-all duration-300 ${
                  idx === activeIndex ? 'w-5 bg-[#B86B7F]' : 'w-[6px] bg-[#E5C2CC]'
                }`}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollToSlide(activeIndex + 1)}
          aria-label="ดูรูปถัดไป"
          className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-[#E7C9D1] bg-[#FFFDFD] text-[#9A596B] transition-colors hover:bg-[#FFF2F5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B86B7F]"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <p className="mt-4 hidden text-center text-[12px] text-[#8E6F77] md:block">
        แตะที่รูปโพลารอยด์แต่ละใบเพื่อเปิดดูภาพขนาดใหญ่
      </p>

      {/* โมดัลขยายดูรูปภาพเต็มขนาด (Lightbox) */}
      {activeLightboxPhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`ดูรูปโพลารอยด์ที่ ${lightboxIndex + 1}`}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#3F3538]/42 p-4 backdrop-blur-[3px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-card-rise relative w-full max-w-[460px] border border-[#EED8DE] bg-[#FFFDFD] p-3.5 pb-6 editorial-shadow sm:p-5 sm:pb-7"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="ปิดหน้าต่างดูรูป"
              className="absolute top-3 right-3 z-20 flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-[#E8CFD6] bg-[#FFFDFD]/92 text-[#6B4A53] transition-colors hover:bg-[#FFF1F5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B86B7F]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[4/4.4] w-full overflow-hidden border border-[#F2E4E8] bg-[#FAF0F2]">
              <img
                src={activeLightboxPhoto.imageUrl}
                alt={activeLightboxPhoto.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-contain"
              />
            </div>

            <div className="mt-4 flex items-end justify-between gap-4 px-1">
              <div className="min-w-0">
                <p className="font-hand text-[15px] leading-relaxed text-[#3F3538]">
                  {activeLightboxPhoto.caption}
                </p>
                <p className="mt-1 text-[12px] tabular-nums text-[#8F6E77]">
                  {String(lightboxIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(wrapSlideIndex(lightboxIndex, -1, photos.length))}
                  aria-label="รูปก่อนหน้า"
                  className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-[#E7C9D1] bg-[#FFFDFD] text-[#9A596B] transition-colors hover:bg-[#FFF2F5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B86B7F]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(wrapSlideIndex(lightboxIndex, 1, photos.length))}
                  aria-label="รูปถัดไป"
                  className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-[#E7C9D1] bg-[#FFFDFD] text-[#9A596B] transition-colors hover:bg-[#FFF2F5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B86B7F]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
