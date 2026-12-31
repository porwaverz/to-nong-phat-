import {useEffect, useMemo, useRef, useState} from 'react';
import {ExternalLink, Pause, Play, Repeat, RotateCcw, Volume2} from 'lucide-react';
import {GREETING_CONFIG} from '../data/greetingConfig';
import {
  buildYouTubeEmbedUrl,
  computeProgressPercent,
  formatTime,
} from '../utils/greeting';

interface WishAndMusicSectionProps {
  opened: boolean;
  onOpenWish: () => void;
}

type PlayerMode = 'mp3' | 'youtube';

/**
 * ปุ่ม "คำอวยพรจากเบ้บ" + การ์ดข้อความอวยพรฉบับเต็ม + เครื่องเล่นเพลงมินิมอล (รองรับ .mp3 และ YouTube)
 */
export function WishAndMusicSection({opened, onOpenWish}: WishAndMusicSectionProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const [playerMode, setPlayerMode] = useState<PlayerMode>('mp3');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLooping, setIsLooping] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [audioNotice, setAudioNotice] = useState<string | null>(null);

  const {music} = GREETING_CONFIG;
  const youtubeEmbedUrl = useMemo(
    () => buildYouTubeEmbedUrl(music.youtubeUrlOrId, music.youtubeStartSeconds, false),
    [music.youtubeStartSeconds, music.youtubeUrlOrId],
  );
  const youtubeWatchUrl = useMemo(() => {
    if (!music.youtubeUrlOrId) return null;
    if (music.youtubeUrlOrId.startsWith('http')) return music.youtubeUrlOrId;
    return `https://www.youtube.com/watch?v=${music.youtubeUrlOrId}&t=${music.youtubeStartSeconds}s`;
  }, [music.youtubeStartSeconds, music.youtubeUrlOrId]);

  const progressPercent = computeProgressPercent(currentTime, duration);

  // เริ่มเล่นเพลงทันทีภายในจังหวะที่ผู้ใช้กดปุ่ม "คำอวยพรจากเบ้บ"
  const attemptPlayAudio = async (resetToStart = false) => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      if (resetToStart || (audio.duration && audio.currentTime >= audio.duration - 0.15)) {
        audio.currentTime = music.mp3StartTime || 0;
      } else if (audio.currentTime < music.mp3StartTime) {
        audio.currentTime = music.mp3StartTime;
      }
      await audio.play();
      setIsPlaying(true);
      setAudioNotice(null);
    } catch {
      setIsPlaying(false);
      setAudioNotice('แตะปุ่มเล่นด้านล่างเพื่อเริ่มฟังเพลงได้เลยนะ');
    }
  };

  const handleOpenWishClick = () => {
    onOpenWish();
    setPlayerMode('mp3');
    // เล่นเสียงภายใน gesture ของการคลิก เพื่อให้มือถือ/LINE/Instagram ยอมเปิดเสียง
    void attemptPlayAudio(false);
    window.setTimeout(() => {
      revealRef.current?.scrollIntoView({behavior: 'smooth', block: 'center'});
    }, 140);
  };

  const handleTogglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      await attemptPlayAudio(false);
    }
  };

  const handleRestart = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = music.mp3StartTime || 0;
    setCurrentTime(music.mp3StartTime || 0);
    await attemptPlayAudio(true);
  };

  const handleSeek = (event: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    const nextTime = Number(event.target.value);
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const handleSwitchMode = (mode: PlayerMode) => {
    setPlayerMode(mode);
    if (mode === 'youtube' && audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.loop = isLooping;
  }, [isLooping]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoadedMetadata = () => {
      setDuration(audio.duration || 0);
      if (music.mp3StartTime > 0 && audio.currentTime < music.mp3StartTime) {
        audio.currentTime = Math.min(music.mp3StartTime, audio.duration || 0);
      }
    };
    const handleTimeUpdate = () => setCurrentTime(audio.currentTime || 0);
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleEnded = () => {
      if (!audio.loop) {
        setIsPlaying(false);
      }
    };
    const handleError = () => {
      setIsPlaying(false);
      setAudioNotice('ไม่สามารถโหลดไฟล์เสียงได้ ลองสลับไปแท็บ YouTube เพื่อฟังเพลงนะ');
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
    };
  }, [music.mp3StartTime]);

  return (
    <section
      id="wish-section"
      aria-label="คำอวยพรและเพลงประกอบ"
      className="relative mx-auto w-full max-w-[680px] px-5 py-5 sm:px-6 sm:py-7"
    >
      {/* Element เสียง .mp3 จริง (ซ่อนอยู่ แต่พร้อมเล่นทันทีเมื่อแตะปุ่ม) */}
      <audio
        ref={audioRef}
        src={music.mp3Src}
        preload="metadata"
        playsInline
        loop={isLooping}
      />

      {/* ปุ่มหลัก: "คำอวยพรจากเบ้บ" */}
      <div className="flex flex-col items-center">
        <button
          type="button"
          onClick={handleOpenWishClick}
          aria-expanded={opened}
          className={`inline-flex min-h-[50px] cursor-pointer items-center justify-center gap-3 rounded-full border px-8 py-3 text-[15px] font-medium tracking-wide whitespace-nowrap transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B86B7F] focus-visible:ring-offset-2 active:scale-[0.98] ${
            opened
              ? 'border-[#B86B7F] bg-[#FFF5F7] text-[#8E4B5D]'
              : 'border-[#B86B7F] bg-[#B86B7F] text-[#FFFDFD] hover:border-[#9E5669] hover:bg-[#A65C70]'
          }`}
          style={{
            boxShadow: opened
              ? 'none'
              : '0 10px 24px -12px rgba(150, 78, 98, 0.5)',
          }}
        >
          <span>{GREETING_CONFIG.wishButtonLabel}</span>
          <span
            aria-hidden="true"
            className={`text-[13px] transition-transform duration-300 ${
              opened ? 'rotate-180' : ''
            }`}
          >
            {opened ? '✓' : '♡'}
          </span>
        </button>
        {!opened && (
          <p className="mt-3 text-[12px] tracking-wide text-[#8C6E76]">
            แตะเพื่ออ่านการ์ดคำอวยพรและเปิดเพลงไปพร้อมกัน
          </p>
        )}
      </div>

      {/* เปิดการ์ดข้อความอวยพร + เครื่องเล่นเพลงทันทีที่กดปุ่ม */}
      {opened && (
        <div ref={revealRef} className="animate-card-rise mt-8 space-y-6 sm:mt-10 sm:space-y-7">
          {/* การ์ดข้อความอวยพรจากเบ้บ */}
          <article className="editorial-shadow relative border border-[#E7CDD4] bg-[#FFFDFD] px-6 py-8 sm:px-11 sm:py-11">
            {/* กรอบเส้นบางด้านในสไตล์การ์ดแฮนด์เมด */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2.5 border border-[#F3E2E7]"
            />

            <div className="relative">
              <div className="flex items-center justify-between gap-4 border-b border-[#F2E2E6] pb-4 text-[12px] tracking-[0.14em] text-[#9A6876]">
                <span className="tabular-nums">{GREETING_CONFIG.dateDisplay}</span>
                <span>{GREETING_CONFIG.recipientSalutation}</span>
              </div>

              <p className="mt-6 text-[16px] leading-[1.95] font-normal tracking-[0.01em] text-[#3F3538] sm:mt-7 sm:text-[17px] sm:leading-[2.05]">
                {GREETING_CONFIG.wishMessage}
              </p>

              <div className="mt-7 flex items-center justify-end gap-2.5 border-t border-[#F4E6EA] pt-4">
                <span className="h-[1px] w-8 bg-[#E4C2CC]" aria-hidden="true" />
                <span className="font-hand text-[14px] text-[#9B586A]">
                  ด้วยความตั้งใจ, {GREETING_CONFIG.senderName}
                </span>
              </div>
            </div>
          </article>

          {/* กล่องเครื่องเล่นเพลงมินิมอลโทนขาว-ชมพู */}
          <div
            aria-label="เครื่องเล่นเพลงประกอบคำอวยพร"
            className="editorial-shadow border border-[#E7CDD4] bg-[#FFFDFD] p-5 sm:p-7"
          >
            {/* หัวกล่องชื่อเพลง + แท็บสลับ .mp3 / YouTube */}
            <div className="flex flex-col gap-4 border-b border-[#F3E4E8] pb-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-[12px] text-[#9C6876]">
                  <Volume2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>เพลงที่ตั้งใจส่งให้</span>
                </div>
                <h3 className="mt-1.5 text-[19px] font-medium tracking-tight text-[#3F3538]">
                  {music.title}
                </h3>
                <p className="text-[13.5px] text-[#7D636A]">{music.artist}</p>
              </div>

              {/* แท็บเลือกแหล่งเสียงแบบเส้นใต้คลีนๆ */}
              <div
                role="tablist"
                aria-label="เลือกวิธีเปิดเพลง"
                className="flex shrink-0 items-center gap-5 border-b border-transparent"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={playerMode === 'mp3'}
                  onClick={() => handleSwitchMode('mp3')}
                  className={`min-h-[40px] cursor-pointer border-b-[1.5px] px-1 text-[13px] whitespace-nowrap transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B86B7F] ${
                    playerMode === 'mp3'
                      ? 'border-[#B86B7F] font-medium text-[#8E4B5D]'
                      : 'border-transparent text-[#8B7178] hover:text-[#3F3538]'
                  }`}
                >
                  ไฟล์เสียง
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={playerMode === 'youtube'}
                  onClick={() => handleSwitchMode('youtube')}
                  className={`min-h-[40px] cursor-pointer border-b-[1.5px] px-1 text-[13px] whitespace-nowrap transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B86B7F] ${
                    playerMode === 'youtube'
                      ? 'border-[#B86B7F] font-medium text-[#8E4B5D]'
                      : 'border-transparent text-[#8B7178] hover:text-[#3F3538]'
                  }`}
                >
                  YouTube
                </button>
              </div>
            </div>

            {/* ท่อนเพลงที่ตั้งใจส่ง */}
            <blockquote className="mt-4 text-center sm:mt-5">
              <p className="font-hand text-[15px] leading-relaxed text-[#955064] sm:text-[16px]">
                “{music.lyricLine}”
              </p>
            </blockquote>

            {/* (ก) โหมดเล่นไฟล์เสียง .mp3 */}
            {playerMode === 'mp3' ? (
              <div className="mt-5">
                {/* แถบความคืบหน้า */}
                <div className="flex items-center gap-3">
                  <span className="w-9 text-right text-[12px] tabular-nums text-[#856B72]">
                    {formatTime(currentTime)}
                  </span>
                  <div className="relative flex flex-1 items-center">
                    <div className="h-[3px] w-full overflow-hidden rounded-full bg-[#F2DFE4]">
                      <div
                        className="h-full rounded-full bg-[#B86B7F] transition-[width] duration-150"
                        style={{width: `${progressPercent}%`}}
                      />
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={duration || 20}
                      step={0.1}
                      value={Math.min(currentTime, duration || 20)}
                      onChange={handleSeek}
                      aria-label="เลื่อนช่วงเวลาเพลง"
                      className="absolute inset-0 h-8 w-full cursor-pointer opacity-0"
                    />
                  </div>
                  <span className="w-9 text-[12px] tabular-nums text-[#856B72]">
                    {formatTime(duration)}
                  </span>
                </div>

                {/* ปุ่มควบคุม: เล่น/หยุด · เล่นใหม่ · เล่นซ้ำ */}
                <div className="mt-5 flex items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => void handleRestart()}
                    aria-label="เริ่มเล่นเพลงใหม่"
                    title="เริ่มเล่นเพลงใหม่"
                    className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-[#E7CCD4] bg-[#FFFDFD] text-[#8E5B69] transition-colors hover:bg-[#FFF3F6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B86B7F]"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => void handleTogglePlay()}
                    aria-label={isPlaying ? 'หยุดเพลงชั่วคราว' : 'เล่นเพลง'}
                    className="flex h-[52px] min-w-[52px] cursor-pointer items-center justify-center gap-2.5 rounded-full border border-[#B86B7F] bg-[#B86B7F] px-6 text-[14px] font-medium text-[#FFFDFD] transition-all duration-200 hover:bg-[#A45A6E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B86B7F] focus-visible:ring-offset-2 active:scale-[0.97]"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="h-4 w-4 fill-current" />
                        <span className="whitespace-nowrap">หยุด</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4 fill-current" />
                        <span className="whitespace-nowrap">เล่นเพลง</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsLooping((prev) => !prev)}
                    aria-label={isLooping ? 'ปิดโหมดเล่นซ้ำ' : 'เปิดโหมดเล่นซ้ำ'}
                    aria-pressed={isLooping}
                    title={isLooping ? 'กำลังเปิดเล่นซ้ำ' : 'เปิดเล่นซ้ำ'}
                    className={`flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B86B7F] ${
                      isLooping
                        ? 'border-[#B86B7F] bg-[#FFF2F5] text-[#9B4F64]'
                        : 'border-[#E7CCD4] bg-[#FFFDFD] text-[#94767E] hover:bg-[#FFF3F6]'
                    }`}
                  >
                    <Repeat className="h-4 w-4" />
                  </button>
                </div>

                {/* แถบจังหวะเบาๆ ขณะเพลงเล่น + แจ้งเตือนสุภาพกรณีมือถือบล็อก Autoplay */}
                <div className="mt-4 flex min-h-[20px] items-center justify-center gap-2 text-[12px] text-[#8E6A74]">
                  {isPlaying ? (
                    <div className="flex items-center gap-2">
                      <span className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
                        <span className="animate-eq-bar h-full w-[2.5px] rounded-full bg-[#C88496]" />
                        <span
                          className="animate-eq-bar h-full w-[2.5px] rounded-full bg-[#B86B7F]"
                          style={{animationDelay: '0.2s'}}
                        />
                        <span
                          className="animate-eq-bar h-full w-[2.5px] rounded-full bg-[#D69BAE]"
                          style={{animationDelay: '0.4s'}}
                        />
                      </span>
                      <span>กำลังเล่นเพลงอยู่{isLooping ? ' · เล่นซ้ำ' : ''}</span>
                    </div>
                  ) : audioNotice ? (
                    <span>{audioNotice}</span>
                  ) : (
                    <span>กดปุ่มเล่นเพื่อฟังท่อนที่ตั้งใจส่งให้</span>
                  )}
                </div>
              </div>
            ) : (
              /* (ข) โหมดฝัง YouTube พร้อมตั้งเวลาเริ่มเล่น */
              <div className="mt-5">
                {youtubeEmbedUrl ? (
                  <>
                    <div className="relative aspect-video w-full overflow-hidden border border-[#EDD7DD] bg-[#FAF0F2]">
                      <iframe
                        src={youtubeEmbedUrl}
                        title={`${music.title} - ${music.artist}`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="h-full w-full"
                      />
                    </div>
                    {youtubeWatchUrl && (
                      <div className="mt-3 flex justify-center">
                        <a
                          href={youtubeWatchUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-1.5 text-[12.5px] text-[#9A586A] underline decoration-[#E2BFC9] underline-offset-4 transition-colors hover:text-[#783E4E]"
                        >
                          <span>เปิดฟังบน YouTube โดยตรง</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="border border-dashed border-[#E4C2CC] bg-[#FFF8FA] px-4 py-6 text-center text-[13px] text-[#8A6A73]">
                    สามารถใส่ลิงก์ YouTube ได้ที่ไฟล์ตั้งค่า greetingConfig.ts
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
