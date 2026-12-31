interface MinimalCatProps {
  /** ทำท่าขยับหูและยิ้มสดใสขึ้นเมื่อชี้หรือเปิดซองจดหมาย */
  excited?: boolean;
  className?: string;
}

/**
 * น้องแมวขี้อ้อนลายเส้นมินิมอล 2D แทนตัวผู้ส่งชื่อ "เบ้บ"
 * ขยับกระพริบตา กระดิกหาง และกระดิกหูเบาๆ อย่างเป็นธรรมชาติ
 */
export function MinimalCat({excited = false, className = ''}: MinimalCatProps) {
  return (
    <svg
      viewBox="0 0 120 88"
      className={`select-none overflow-visible ${className}`}
      aria-hidden="true"
    >
      {/* หางแมวกระดิกเบาๆ ด้านหลัง */}
      <g className="animate-cat-tail">
        <path
          d="M84 62 C98 58, 108 46, 104 32 C102 24, 94 24, 94 31"
          fill="none"
          stroke="#3F3538"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <path
          d="M84 62 C98 58, 108 46, 104 32 C102 24, 94 24, 94 31"
          fill="none"
          stroke="#FFFDFC"
          strokeWidth="0.9"
          strokeLinecap="round"
          opacity="0.35"
        />
      </g>

      <g className="animate-cat-bob">
        {/* ลำตัวกลมๆ เกาะขอบซองจดหมาย */}
        <ellipse cx="56" cy="68" rx="28" ry="18" fill="#FFFDFD" stroke="#3F3538" strokeWidth="1.9" />

        {/* หูซ้าย */}
        <path
          d="M36 42 L31 19 C30.5 16.5, 33 15.4, 35 17 L48 28 Z"
          fill="#FFFDFD"
          stroke="#3F3538"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path d="M36 37 L34 23.5 L44 31 Z" fill="#F5CFD9" />

        {/* หูขวา (กระดิกเบาๆ) */}
        <g className="animate-cat-ear">
          <path
            d="M76 42 L81 19 C81.5 16.5, 79 15.4, 77 17 L64 28 Z"
            fill="#FFFDFD"
            stroke="#3F3538"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path d="M76 37 L78 23.5 L68 31 Z" fill="#F5CFD9" />
        </g>

        {/* หัวกลมละมุน */}
        <ellipse cx="56" cy="46" rx="26" ry="21" fill="#FFFDFD" stroke="#3F3538" strokeWidth="1.9" />

        {/* แก้มชมพูอ่อน */}
        <ellipse cx="40" cy="51" rx="5.5" ry="3.2" fill="#F4C7D3" opacity={excited ? '0.88' : '0.68'} />
        <ellipse cx="72" cy="51" rx="5.5" ry="3.2" fill="#F4C7D3" opacity={excited ? '0.88' : '0.68'} />

        {/* ดวงตากระพริบ */}
        {excited ? (
          <g stroke="#3F3538" strokeWidth="1.9" strokeLinecap="round" fill="none">
            <path d="M43 45.5 Q46.5 41.5 50 45.5" />
            <path d="M62 45.5 Q65.5 41.5 69 45.5" />
          </g>
        ) : (
          <>
            <g className="animate-cat-eye">
              <ellipse cx="46.5" cy="45" rx="2.7" ry="3.1" fill="#3F3538" />
              <circle cx="47.4" cy="43.8" r="0.95" fill="#FFFFFF" />
            </g>
            <g className="animate-cat-eye">
              <ellipse cx="65.5" cy="45" rx="2.7" ry="3.1" fill="#3F3538" />
              <circle cx="66.4" cy="43.8" r="0.95" fill="#FFFFFF" />
            </g>
          </>
        )}

        {/* จมูกชมพูและปากแมว */}
        <path d="M54 49.8 L58 49.8 L56 52.2 Z" fill="#D4889C" />
        <path
          d="M52 53.5 Q54 55.8 56 53.2 Q58 55.8 60 53.5"
          fill="none"
          stroke="#3F3538"
          strokeWidth="1.45"
          strokeLinecap="round"
        />

        {/* หนวดเล็กๆ สไตล์มินิมอล */}
        <g stroke="#8E7A80" strokeWidth="1.05" strokeLinecap="round" opacity="0.72">
          <path d="M34 48 L24 46.5" />
          <path d="M34 51.5 L24.5 52.5" />
          <path d="M78 48 L88 46.5" />
          <path d="M78 51.5 L87.5 52.5" />
        </g>

        {/* อุ้งเท้าน้อยๆ เกาะขอบซองจดหมาย */}
        <ellipse cx="43" cy="68" rx="6.2" ry="4.6" fill="#FFFDFD" stroke="#3F3538" strokeWidth="1.75" />
        <ellipse cx="69" cy="68" rx="6.2" ry="4.6" fill="#FFFDFD" stroke="#3F3538" strokeWidth="1.75" />
        <path d="M41 68.5 L41 71.2 M45 68.5 L45 71.2" stroke="#D89BAC" strokeWidth="1" strokeLinecap="round" />
        <path d="M67 68.5 L67 71.2 M71 68.5 L71 71.2" stroke="#D89BAC" strokeWidth="1" strokeLinecap="round" />
      </g>
    </svg>
  );
}
