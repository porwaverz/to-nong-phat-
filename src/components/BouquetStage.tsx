import {useState} from 'react';
import {GrandBouquet} from './GrandBouquet';
import {MinimalCat} from './MinimalCat';
import {GREETING_CONFIG} from '../data/greetingConfig';

interface BouquetStageProps {
  envelopeOpen: boolean;
  onToggleEnvelope: () => void;
  replayKey: number;
}

/**
 * เวทีหลักหน้าแรก: ช่อดอกไม้ 2D โทนขาว-ชมพู + ซองจดหมายผนึกครั่งหัวใจ + น้องแมว "เบ้บ" เกาะขอบซอง
 */
export function BouquetStage({
  envelopeOpen,
  onToggleEnvelope,
  replayKey,
}: BouquetStageProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <section
      aria-label="ช่อดอกไม้และซองจดหมาย"
      className="relative mx-auto flex w-full max-w-[440px] flex-col items-center pt-0 pb-4 sm:max-w-[460px]"
    >
      {/* ช่อดอกไม้แกรนด์ 2D */}
      <div
        key={replayKey}
        className="animate-bouquet-bloom relative w-full max-w-[350px] sm:max-w-[390px]"
      >
        <GrandBouquet />

        {/* ซองจดหมายสีขาวคลีนติดผนึกครั่งหัวใจสีชมพู + น้องแมว "เบ้บ" เสียบอยู่ที่ช่อดอกไม้ */}
        <div className="pointer-events-none absolute inset-x-0 -bottom-[4%] flex justify-center sm:-bottom-[2%]">
          <div className="pointer-events-auto relative flex flex-col items-center">
            {/* น้องแมวขี้อ้อนเกาะขอบบนของซองจดหมาย */}
            <div className="pointer-events-none relative z-20 -mb-[14px] ml-[98px] flex flex-col items-center sm:-mb-[15px] sm:ml-[108px]">
              <span className="font-hand mb-0.5 text-[11px] tracking-wide text-[#8A5A67]">
                จาก{GREETING_CONFIG.senderName}
              </span>
              <MinimalCat
                excited={hovered || envelopeOpen}
                className="h-[58px] w-[78px] sm:h-[66px] sm:w-[90px]"
              />
            </div>

            {/* ปุ่มซองจดหมายโต้ตอบได้ */}
            <button
              type="button"
              onClick={onToggleEnvelope}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              onFocus={() => setHovered(true)}
              onBlur={() => setHovered(false)}
              aria-expanded={envelopeOpen}
              aria-controls="polaroid-gallery-section"
              aria-label={
                envelopeOpen
                  ? 'ซองจดหมายเปิดอยู่แล้ว แตะเพื่อดูหรือพับเก็บ'
                  : 'เปิดซองจดหมายเพื่อดูรูปโพลารอยด์'
              }
              className="group relative z-10 h-[106px] w-[176px] cursor-pointer rounded-[6px] border border-[#E6CCD3] bg-[#FFFDFD] text-left transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B86B7F] focus-visible:ring-offset-2 sm:h-[116px] sm:w-[194px]"
              style={{
                boxShadow: hovered
                  ? '0 18px 34px -14px rgba(150, 78, 98, 0.34), 0 3px 10px -2px rgba(63, 53, 56, 0.08)'
                  : '0 14px 28px -16px rgba(150, 78, 98, 0.28), 0 2px 8px -2px rgba(63, 53, 56, 0.06)',
                transform: envelopeOpen
                  ? 'translateY(-4px) rotate(-1deg)'
                  : hovered
                    ? 'translateY(-6px) rotate(-1.5deg)'
                    : 'translateY(0) rotate(-1.5deg)',
              }}
            >
              {/* การ์ดรูปถ่ายเล็กๆ โผล่ออกมาเมื่อเปิดฝาซอง */}
              <div
                aria-hidden="true"
                className={`absolute inset-x-3 top-2 flex h-[74px] flex-col items-center justify-center rounded-[3px] border border-[#EAD4DA] bg-[#FFF7F9] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  envelopeOpen ? 'visible -translate-y-8 opacity-100' : 'invisible translate-y-0 opacity-0'
                }`}
              >
                <span className="h-[1px] w-10 bg-[#DFBCC6]" />
                <span className="font-hand mt-1.5 text-[11px] text-[#9E5B6D]">
                  เปิดดูรูปด้านล่างเลย
                </span>
                <span className="mt-1 h-[1px] w-7 bg-[#EBD2D9]" />
              </div>

              {/* ตัวซองด้านใน */}
              <svg
                viewBox="0 0 200 120"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="relative z-10 h-full w-full overflow-hidden rounded-[5px]"
              >
                <rect x="0" y="0" width="200" height="120" fill="#FFFDFD" />
                <path d="M0 0 L100 66 L200 0" fill="#F9EFF2" opacity="0.65" />
                {/* พับซ้าย-ขวา */}
                <path d="M0 0 L102 62 L0 120 Z" fill="#FCF6F8" stroke="#E8D2D8" strokeWidth="1" />
                <path d="M200 0 L98 62 L200 120 Z" fill="#FAF1F4" stroke="#E8D2D8" strokeWidth="1" />
                {/* พับล่าง */}
                <path d="M0 120 L100 54 L200 120 Z" fill="#FFFDFD" stroke="#E4CBD2" strokeWidth="1" />
              </svg>

              {/* ฝาซองจดหมายเปิดพับได้ */}
              <div
                aria-hidden="true"
                className={`envelope-flap pointer-events-none absolute inset-x-0 top-0 z-20 h-[62%] ${
                  envelopeOpen ? 'envelope-flap-open' : ''
                }`}
              >
                <svg
                  viewBox="0 0 200 76"
                  preserveAspectRatio="none"
                  className="h-full w-full overflow-visible"
                >
                  <path
                    d="M0 0 L100 72 L200 0 Z"
                    fill="#FFFBF9"
                    stroke="#E3C7CF"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* ผนึกครั่งรูปหัวใจสีชมพูโรสวูด */}
              <div
                aria-hidden="true"
                className={`absolute top-[52%] left-1/2 z-30 -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${
                  envelopeOpen ? 'scale-90 opacity-0' : 'opacity-100'
                }`}
              >
                <div className="animate-seal-pulse flex h-11 w-11 items-center justify-center rounded-full border border-[#A5586D]/30 bg-gradient-to-br from-[#D58C9F] via-[#B86B7F] to-[#A0556A] shadow-[0_4px_12px_rgba(150,78,98,0.34)]">
                  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-[#FFF5F7]">
                    <path d="M12 20.4c-.3 0-.6-.1-.8-.3C7.2 16.5 4 13.7 4 9.9 4 7.3 6 5.4 8.5 5.4c1.4 0 2.7.7 3.5 1.8.8-1.1 2.1-1.8 3.5-1.8C18 5.4 20 7.3 20 9.9c0 3.8-3.2 6.6-7.2 10.2-.2.2-.5.3-.8.3Z" />
                  </svg>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* คำชวนแตะซองจดหมายแบบคลีนๆ ไม่มีกรอบแคปซูล */}
      <button
        type="button"
        onClick={onToggleEnvelope}
        className="mt-8 inline-flex min-h-[44px] cursor-pointer items-center gap-2 px-3 text-[13px] font-normal tracking-wide text-[#9A596B] transition-colors duration-200 hover:text-[#783E4E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B86B7F] focus-visible:ring-offset-2 sm:mt-7"
      >
        <span className="h-[1px] w-5 bg-[#E2BDC7]" aria-hidden="true" />
        <span>
          {envelopeOpen ? 'เปิดซองจดหมายแล้ว · เลื่อนดูรูปด้านล่าง' : 'แตะที่ซองจดหมายเพื่อเปิดดูรูป'}
        </span>
        <span className="h-[1px] w-5 bg-[#E2BDC7]" aria-hidden="true" />
      </button>
    </section>
  );
}
