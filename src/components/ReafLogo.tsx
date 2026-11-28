import Link from "next/link";

interface ReafLogoProps {
  variant?: "light" | "dark" | "hero";
  showSubtitle?: boolean;
  className?: string;
}

/**
 * REAF Architects 심볼 및 워드마크
 * 두 개의 교차하는 건축 입면/문틀 선으로 'RE(다시) → AF(앞으로)'의 전이 공간을 상징합니다.
 */
export function ReafLogo({
  variant = "light",
  showSubtitle = true,
  className = "",
}: ReafLogoProps) {
  const isDarkSurface = variant === "dark" || variant === "hero";
  const textColor = isDarkSurface ? "text-[#F7F4EE]" : "text-[#1C1B18]";
  const subColor = isDarkSurface ? "text-[#C5BEB2]" : "text-[#5C574F]";
  const strokeMain = isDarkSurface ? "#F7F4EE" : "#1C1B18";
  const strokeAccent = variant === "hero" ? "#DFC4A6" : "#8B6B4E";

  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-3.5 focus:outline-none ${className}`}
      aria-label="리프 건축사사무소 홈으로 이동"
    >
      {/* 건축적 문턱(Threshold) SVG 심볼 */}
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-500 group-hover:scale-[1.03]"
        aria-hidden="true"
      >
        <rect
          x="3"
          y="5"
          width="20"
          height="26"
          stroke={strokeMain}
          strokeWidth="1.35"
        />
        <path
          d="M13 31V11H31V31"
          stroke={strokeAccent}
          strokeWidth="1.35"
        />
        <line
          x1="2"
          y1="31"
          x2="34"
          y2="31"
          stroke={strokeMain}
          strokeWidth="1.35"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-[22px] tracking-[0.22em] font-medium uppercase ${textColor}`}
        >
          REAF
        </span>
        {showSubtitle && (
          <span
            className={`mt-1 text-[10px] tracking-[0.14em] font-normal ${subColor}`}
          >
            리프 건축사사무소
          </span>
        )}
      </div>
    </Link>
  );
}
