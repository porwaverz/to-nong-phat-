import {useMemo} from 'react';
import {createAmbientMotes, createAmbientPetals} from '../utils/greeting';

interface AmbientBackdropProps {
  /** เปลี่ยนค่าเพื่อเริ่มรอบกลีบดอกไม้ลอยใหม่อย่างนุ่มนวล */
  replayKey: number;
}

const PETAL_COLORS = {
  blush: {fill: '#F6CFD9', stroke: '#E9B7C5'},
  ivory: {fill: '#FFFBF9', stroke: '#F0D6DD'},
  rose: {fill: '#EFC2CE', stroke: '#DDA3B3'},
} as const;

/**
 * ฉากหลังกลีบดอกไม้สีชมพูอ่อนและจุดแสงคลีนๆ ที่ลอยช้าๆ ด้านหลัง
 * ใช้ transform และ opacity เท่านั้นเพื่อความลื่นไหลบนมือถือ
 */
export function AmbientBackdrop({replayKey}: AmbientBackdropProps) {
  const petals = useMemo(() => createAmbientPetals(14), []);
  const motes = useMemo(() => createAmbientMotes(12), []);

  return (
    <div
      key={replayKey}
      aria-hidden="true"
      className="paper-grain pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* จุดแสงคลีนละมุน */}
      {motes.map((mote) => (
        <span
          key={`mote-${mote.id}`}
          className="animate-mote-float absolute rounded-full"
          style={
            {
              left: `${mote.leftPercent}%`,
              top: `${mote.topPercent}%`,
              width: `${mote.sizePx}px`,
              height: `${mote.sizePx}px`,
              background:
                mote.id % 2 === 0
                  ? 'radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(242,198,210,0.45) 70%, transparent 100%)'
                  : 'radial-gradient(circle, rgba(242,198,210,0.68) 0%, rgba(232,180,194,0.18) 70%, transparent 100%)',
              '--mote-duration': `${mote.durationSec}s`,
              '--mote-delay': `${mote.delaySec}s`,
            } as React.CSSProperties
          }
        />
      ))}

      {/* กลีบดอกไม้ 2D ลอยช้าๆ */}
      {petals.map((petal) => {
        const palette = PETAL_COLORS[petal.tint];
        return (
          <svg
            key={`petal-${petal.id}`}
            viewBox="0 0 24 24"
            className="animate-petal-drift absolute top-0"
            style={
              {
                left: `${petal.leftPercent}%`,
                width: `${petal.sizePx}px`,
                height: `${petal.sizePx * 1.15}px`,
                '--petal-duration': `${petal.durationSec}s`,
                '--petal-delay': `${petal.delaySec}s`,
                '--petal-sway': `${petal.swayPx}px`,
                '--petal-rot': `${petal.rotationDeg}deg`,
                '--petal-opacity': `${petal.opacity}`,
              } as React.CSSProperties
            }
          >
            <path
              d="M12 2.2 C16.8 5.2, 19.6 10.6, 17.6 16.4 C16.1 20.1, 13.7 21.8, 12 21.8 C10.3 21.8, 7.9 20.1, 6.4 16.4 C4.4 10.6, 7.2 5.2, 12 2.2 Z"
              fill={palette.fill}
              stroke={palette.stroke}
              strokeWidth="0.65"
            />
            <path
              d="M12 6.5 C12.4 11.2, 12.1 15.6, 11.6 19.2"
              stroke={palette.stroke}
              strokeWidth="0.5"
              strokeLinecap="round"
              opacity="0.6"
              fill="none"
            />
          </svg>
        );
      })}
    </div>
  );
}
