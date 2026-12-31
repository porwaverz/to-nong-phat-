/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import {ArrowUp} from 'lucide-react';
import {AmbientBackdrop} from './components/AmbientBackdrop';
import {BouquetStage} from './components/BouquetStage';
import {PolaroidGallery} from './components/PolaroidGallery';
import {WishAndMusicSection} from './components/WishAndMusicSection';
import {GREETING_CONFIG} from './data/greetingConfig';

export default function App() {
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [wishOpen, setWishOpen] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

  const handleToggleEnvelope = () => {
    setEnvelopeOpen((prev) => {
      const next = !prev;
      if (next) {
        window.setTimeout(() => {
          document
            .getElementById('polaroid-gallery-section')
            ?.scrollIntoView({behavior: 'smooth', block: 'start'});
        }, 420);
      }
      return next;
    });
  };

  const handleReplayTop = () => {
    setReplayKey((prev) => prev + 1);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <div className="relative min-h-svh w-full overflow-x-clip">
      {/* ฉากหลังกลีบดอกไม้และจุดแสงอ่อนๆ */}
      <AmbientBackdrop replayKey={replayKey} />

      <main className="relative z-10 mx-auto flex min-h-svh w-full max-w-[1080px] flex-col items-center px-4 sm:px-6">
        {/* ส่วนหัวเรียบหรู: วันที่และคำจ่าหน้า */}
        <header className="w-full max-w-[520px] pt-7 pb-1 text-center sm:pt-10 sm:pb-2">
          <p className="font-serif-editorial text-[15px] font-medium tracking-[0.2em] tabular-nums text-[#9D5F70] sm:text-[16.5px]">
            {GREETING_CONFIG.dateDisplay}
          </p>
          <h1
            className="mt-2 text-[clamp(2rem,6vw,2.85rem)] font-medium tracking-[0.02em] text-[#3F3538]"
            style={{textWrap: 'balance'}}
          >
            {GREETING_CONFIG.recipientSalutation}
          </h1>
          <div
            aria-hidden="true"
            className="mx-auto mt-3 h-[1px] w-16 bg-gradient-to-r from-transparent via-[#E0B7C3] to-transparent"
          />
        </header>

        {/* ช่อดอกไม้ 2D โทนขาว-ชมพู + ซองจดหมายผนึกครั่งหัวใจ + น้องแมว "เบ้บ" */}
        <BouquetStage
          envelopeOpen={envelopeOpen}
          onToggleEnvelope={handleToggleEnvelope}
          replayKey={replayKey}
        />

        {/* แกลเลอรีโพลารอยด์รวมรูปศิลปิน (เผยเมื่อกดเปิดซองจดหมาย) */}
        <PolaroidGallery photos={GREETING_CONFIG.polaroids} visible={envelopeOpen} />

        {/* เส้นคั่นบางเบา */}
        <div
          aria-hidden="true"
          className="my-2 h-[1px] w-20 bg-gradient-to-r from-transparent via-[#E4C2CC] to-transparent"
        />

        {/* ปุ่มเปิดคำอวยพรฉบับเต็ม + เครื่องเล่นเพลง */}
        <WishAndMusicSection opened={wishOpen} onOpenWish={() => setWishOpen(true)} />

        {/* ส่วนปิดท้ายอบอุ่นถึงน้องภัทร */}
        <footer className="mt-auto w-full max-w-[560px] border-t border-[#F0DFE4] px-4 pt-9 pb-14 text-center sm:pt-11 sm:pb-16">
          <p className="font-serif-editorial text-[21px] font-medium text-[#8C4D5F] sm:text-[23px]">
            {GREETING_CONFIG.closingTitle}
          </p>
          <p className="mt-2 text-[14px] leading-relaxed text-[#7A6168]">
            {GREETING_CONFIG.closingNote}
          </p>

          <button
            type="button"
            onClick={handleReplayTop}
            className="mt-6 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#E4C2CC] bg-[#FFFDFD]/85 px-6 py-2.5 text-[13px] text-[#945365] whitespace-nowrap transition-colors duration-200 hover:border-[#B86B7F] hover:bg-[#FFF3F6] hover:text-[#783E4E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B86B7F] focus-visible:ring-offset-2"
          >
            <ArrowUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{GREETING_CONFIG.replayButtonLabel}</span>
          </button>

          <p className="mt-6 text-[11.5px] tracking-[0.14em] text-[#A98891]">
            01 · 01 · 2027 · จาก{GREETING_CONFIG.senderName}
          </p>
        </footer>
      </main>
    </div>
  );
}
