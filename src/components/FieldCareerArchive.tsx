import { fieldConstructionProjects } from "@/data/site";

interface FieldCareerArchiveProps {
  backgroundVariant?: "primary" | "secondary";
}

export function FieldCareerArchive({
  backgroundVariant = "primary",
}: FieldCareerArchiveProps) {
  const bgClass =
    backgroundVariant === "secondary" ? "bg-[#EFECE4]/55" : "bg-[#F7F4EE]";

  return (
    <section className={`border-b border-[#DDD6C9] ${bgClass}`}>
      <div className="mx-auto max-w-[1380px] px-6 py-20 md:px-10 md:py-24">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] tracking-[0.24em] text-[#8B6B4E] uppercase">
              FIELD CONSTRUCTION ARCHIVE · 10 YEARS
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#1C1B18] break-keep">
              민간 대형 건설현장 주요 시공 수행 이력 (7건)
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#5C574F] break-keep">
              공공건축 공사감독 이전, 삼환기업(주)·남양건설(주)·이수건설(주)에서
              10년간 현장을 지키며 탑다운·슬러리월·SPS·SRC·대단지 공동주택 등
              고난도 공법과 하자보수를 직접 수행한 실무 기록입니다.
            </p>
          </div>
          <p className="text-xs text-[#8E877D] break-keep">
            * 기존 건축물 저작권 보호를 위해 텍스트 아카이브로 제공합니다
          </p>
        </div>

        <div className="mt-12 divide-y divide-[#DDD6C9] border-y border-[#DDD6C9]">
          {fieldConstructionProjects.map((item) => (
            <div
              key={item.index}
              className="grid grid-cols-1 gap-5 py-8 lg:grid-cols-12 lg:items-start lg:gap-8"
            >
              {/* Index & Company */}
              <div className="lg:col-span-3 flex items-baseline gap-4">
                <span className="font-display text-2xl text-[#8B6B4E]">
                  {item.index}
                </span>
                <div>
                  <span className="inline-block border border-[#DDD6C9] bg-[#F7F4EE] px-2.5 py-0.5 text-[11px] font-medium tracking-[0.06em] text-[#1C1B18]">
                    {item.company}
                  </span>
                  <p className="mt-2 text-xs text-[#8E877D] break-keep">
                    {item.scale}
                  </p>
                </div>
              </div>

              {/* Title & Narrative */}
              <div className="lg:col-span-6">
                <h3 className="font-serif text-lg md:text-xl font-medium text-[#1C1B18] break-keep">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-7 text-[#5C574F] break-keep">
                  {item.summary}
                </p>
              </div>

              {/* Technical Tags */}
              <div className="lg:col-span-3 flex flex-wrap gap-2 lg:justify-end">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-[#DDD6C9] bg-[#EFECE4]/70 px-2.5 py-1 text-[11px] text-[#5C574F]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
