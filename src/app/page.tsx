import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getProjects } from "@/lib/notion";
import {
  cmHighlights,
  designProcess,
  servicePillars,
  siteConfig,
} from "@/data/site";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";

export default async function HomePage() {
  const projects = await getProjects();
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 4);
  const showcaseProject =
    projects.find((p) => p.slug === "namyangju-children-vision-center") ??
    projects.find((p) => p.beforeImage) ??
    projects[0];

  return (
    <div className="bg-[#F7F4EE] text-[#1C1B18]">
      {/* 1. Hero Section */}
      <section className="relative min-h-[84vh] w-full overflow-hidden border-b border-[#DDD6C9] flex items-end">
        <Image
          src="/images/projects/hero-main.jpg"
          alt="리프 건축사사무소 대표 건축 공간 전경"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Readability Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1917]/88 via-[#1A1917]/38 to-[#1A1917]/15" />

        {/* Architectural Framing Hairlines */}
        <div className="pointer-events-none absolute inset-6 md:inset-10 border border-[#F7F4EE]/20" />

        <div className="relative z-10 mx-auto w-full max-w-[1380px] px-6 pb-16 pt-32 md:px-10 md:pb-24">
          <div className="max-w-3xl animate-fade-up">
            <div className="inline-flex flex-wrap items-center gap-3 border border-[#F7F4EE]/30 bg-[#1A1917]/40 px-3.5 py-1.5 text-[11px] tracking-[0.22em] text-[#E5DFD3] backdrop-blur-sm">
              <span>RE : 다시</span>
              <span className="h-3 w-[1px] bg-[#DFC4A6]/60" />
              <span>AF : 앞으로</span>
              <span className="hidden sm:inline-block h-3 w-[1px] bg-[#DFC4A6]/60" />
              <span className="hidden sm:inline text-[#DFC4A6]">
                PUBLIC SUPERVISION · CM
              </span>
            </div>

            <h1 className="mt-6 font-serif text-4xl font-medium leading-[1.28] tracking-tight text-[#F7F4EE] sm:text-5xl md:text-6xl break-keep">
              다시, 앞으로
              <br />
              공간의 다음 시간을 짓다
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-7 text-[#E5DFD3]/90 md:text-base md:leading-8 break-keep">
              공공건축 공사감독 12년 · 현장 시공 10년의 CM(건설사업관리) 전문가,
              건축사 · 건축시공기술사가 이끄는 리프 건축사사무소입니다.
              리모델링·재생 건축부터 공공·문화·근린생활시설까지 완공 이후의 삶을
              설계하고 지켜냅니다.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/works"
                className="inline-flex items-center gap-2.5 bg-[#F7F4EE] px-7 py-3.5 text-xs tracking-[0.16em] text-[#1C1B18] font-medium transition-colors hover:bg-[#DFC4A6]"
              >
                <span>수행 프로젝트 보기</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border border-[#F7F4EE]/60 bg-[#1A1917]/35 px-7 py-3.5 text-xs tracking-[0.16em] text-[#F7F4EE] backdrop-blur-sm transition-colors hover:bg-[#F7F4EE]/15"
              >
                <span>CM · 건축 상담 문의</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 1.5 CM Authority Strip */}
      <section className="border-b border-[#DDD6C9] bg-[#EFECE4]/60">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 divide-y divide-[#DDD6C9] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {cmHighlights.map((item, idx) => (
            <div
              key={item.label}
              className={`px-6 py-7 md:px-8 ${
                idx >= 2 ? "sm:border-t sm:border-[#DDD6C9] lg:border-t-0" : ""
              } ${idx % 2 === 1 ? "sm:border-l sm:border-[#DDD6C9]" : ""}`}
            >
              <p className="font-display text-2xl md:text-3xl font-medium text-[#8B6B4E]">
                {item.metric}
              </p>
              <p className="mt-2 text-sm font-medium text-[#1C1B18] break-keep">
                {item.label}
              </p>
              <p className="mt-1 text-xs leading-5 text-[#5C574F] break-keep">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Manifesto (RE + AF) Section */}
      <section className="border-b border-[#DDD6C9]">
        <div className="mx-auto max-w-[1380px] px-6 py-20 md:px-10 md:py-28">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-[11px] tracking-[0.24em] text-[#8B6B4E] uppercase">
                PHILOSOPHY · RE + AF
              </p>
              <h2 className="mt-4 font-serif text-3xl font-medium leading-[1.4] text-[#1C1B18] md:text-4xl break-keep">
                과거의 시간을 존중하며,
                <br />
                내일의 쓰임을 엽니다.
              </h2>
              <p className="mt-5 text-sm leading-7 text-[#5C574F] break-keep">
                {siteConfig.englishName}의 이름 &lsquo;리프(REAF)&rsquo;는{" "}
                <strong className="font-medium text-[#1C1B18]">
                  다시(Re)
                </strong>
                와{" "}
                <strong className="font-medium text-[#1C1B18]">
                  앞으로·그 이후(After)
                </strong>
                의 앞글자를 모아 지었습니다. 모든 프로젝트는 땅과 건물에 쌓인
                시간을 다시 읽고, 완공 이후의 새로운 시작을 준비하는 과정입니다.
              </p>
              <Link
                href="/about"
                className="mt-8 inline-flex items-center gap-2 border-b border-[#1C1B18] pb-1 text-xs tracking-[0.16em] text-[#1C1B18] transition-colors hover:border-[#8B6B4E] hover:text-[#8B6B4E]"
              >
                <span>대표 건축사 · 스튜디오 소개</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-8 sm:grid-cols-2 border-t border-[#DDD6C9] pt-10 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-14">
              {/* RE Card */}
              <div className="flex flex-col justify-between border-b border-[#DDD6C9] pb-8 sm:border-b-0 sm:pb-0">
                <div>
                  <div className="flex items-baseline justify-between border-b border-[#DDD6C9] pb-4">
                    <span className="font-display text-5xl font-medium tracking-wider text-[#1C1B18]">
                      {siteConfig.philosophy.re.code}
                    </span>
                    <span className="text-xs tracking-[0.16em] text-[#8B6B4E]">
                      {siteConfig.philosophy.re.korean}
                    </span>
                  </div>
                  <h3 className="mt-6 font-serif text-xl font-medium text-[#1C1B18] break-keep">
                    {siteConfig.philosophy.re.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#5C574F] break-keep">
                    {siteConfig.philosophy.re.description}
                  </p>
                </div>
                <p className="mt-6 text-[11px] tracking-[0.18em] text-[#8E877D] uppercase">
                  01 · RE-READING THE CONTEXT
                </p>
              </div>

              {/* AF Card */}
              <div className="flex flex-col justify-between sm:border-l sm:border-[#DDD6C9] sm:pl-8">
                <div>
                  <div className="flex items-baseline justify-between border-b border-[#DDD6C9] pb-4">
                    <span className="font-display text-5xl font-medium tracking-wider text-[#8B6B4E]">
                      {siteConfig.philosophy.af.code}
                    </span>
                    <span className="text-xs tracking-[0.16em] text-[#5C574F]">
                      {siteConfig.philosophy.af.korean}
                    </span>
                  </div>
                  <h3 className="mt-6 font-serif text-xl font-medium text-[#1C1B18] break-keep">
                    {siteConfig.philosophy.af.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#5C574F] break-keep">
                    {siteConfig.philosophy.af.description}
                  </p>
                </div>
                <p className="mt-6 text-[11px] tracking-[0.18em] text-[#8E877D] uppercase">
                  02 · OPENING THE AFTER
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Selected Works Section (Real Supervised Public Architecture) */}
      <section className="border-b border-[#DDD6C9]">
        <div className="mx-auto max-w-[1380px] px-6 py-20 md:px-10 md:py-28">
          <div className="flex flex-col gap-4 border-b border-[#DDD6C9] pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] tracking-[0.24em] text-[#8B6B4E] uppercase">
                SELECTED WORKS · FIELD SUPERVISION
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#1C1B18] md:text-4xl break-keep">
                주요 공사감독 · 공공건축 수행 실적
              </h2>
            </div>
            <Link
              href="/works"
              className="inline-flex items-center gap-2 text-xs tracking-[0.16em] text-[#1C1B18] hover:text-[#8B6B4E] transition-colors"
            >
              <span>전체 작업 보기 ({projects.length})</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2">
            {featuredProjects.map((project, idx) => (
              <Link
                key={project.slug}
                href={`/works/${project.slug}`}
                className={`group block ${idx % 2 === 1 ? "md:mt-12" : ""}`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#DDD6C9] bg-[#EFECE4]">
                  <Image
                    src={project.coverImage}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 left-3 bg-[#1C1B18]/85 px-2.5 py-1 text-[10px] tracking-[0.14em] text-[#F7F4EE] backdrop-blur-sm">
                    {project.recordType}
                  </span>
                </div>

                <div className="mt-5 flex items-baseline justify-between border-b border-[#DDD6C9] pb-4">
                  <div className="flex items-baseline gap-3.5">
                    <span className="font-display text-lg text-[#8B6B4E]">
                      {project.number}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-medium text-[#1C1B18] group-hover:text-[#8B6B4E] transition-colors break-keep">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#8E877D]">
                        {project.category} · {project.location}
                      </p>
                    </div>
                  </div>
                  <span className="font-display text-sm text-[#8E877D]">
                    {project.year}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive RE -> AF Field Supervision Showcase */}
      {showcaseProject.beforeImage && (
        <section className="border-b border-[#DDD6C9] bg-[#EFECE4]">
          <div className="mx-auto max-w-[1380px] px-6 py-20 md:px-10 md:py-28">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <BeforeAfterSlider
                  beforeImage={showcaseProject.beforeImage}
                  afterImage={showcaseProject.coverImage}
                  beforeAlt={`${showcaseProject.title} 시공 중 현장 모습`}
                  afterAlt={`${showcaseProject.title} 준공 완공 전경`}
                  beforeLabel={showcaseProject.beforeLabel}
                  afterLabel={showcaseProject.afterLabel}
                />
              </div>

              <div className="lg:col-span-5 space-y-6">
                <div>
                  <p className="text-[11px] tracking-[0.24em] text-[#8B6B4E] uppercase">
                    RE → AF · FIELD RECORD
                  </p>
                  <h2 className="mt-3 font-serif text-3xl font-medium leading-snug text-[#1C1B18] break-keep">
                    {showcaseProject.title}
                  </h2>
                  <p className="mt-2 text-xs tracking-[0.12em] text-[#8E877D]">
                    {showcaseProject.location} · {showcaseProject.area}
                  </p>
                </div>

                <div className="space-y-4 border-y border-[#DDD6C9] py-6">
                  <div>
                    <p className="text-xs font-medium tracking-[0.14em] text-[#8E877D]">
                      RE · 현장의 조건과 과제
                    </p>
                    <p className="mt-1.5 text-sm leading-7 text-[#5C574F] break-keep">
                      {showcaseProject.beforeNote}
                    </p>
                  </div>
                  <div className="pt-2">
                    <p className="text-xs font-medium tracking-[0.14em] text-[#8B6B4E]">
                      AF · 공사감독 및 완공 해법
                    </p>
                    <p className="mt-1.5 text-sm leading-7 text-[#1C1B18] break-keep">
                      {showcaseProject.afterNote}
                    </p>
                  </div>
                </div>

                <Link
                  href={`/works/${showcaseProject.slug}`}
                  className="inline-flex items-center gap-2.5 bg-[#1C1B18] px-6 py-3.5 text-xs tracking-[0.16em] text-[#F7F4EE] transition-colors hover:bg-[#8B6B4E]"
                >
                  <span>현장 기록 상세 보기</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 5. Expertise & Compact Process */}
      <section className="border-b border-[#DDD6C9]">
        <div className="mx-auto max-w-[1380px] px-6 py-20 md:px-10 md:py-28">
          <div className="flex flex-col gap-4 border-b border-[#DDD6C9] pb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] tracking-[0.24em] text-[#8B6B4E] uppercase">
                PRACTICE & EXPERTISE
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#1C1B18] md:text-4xl break-keep">
                리프가 다루는 영역과 일하는 방식
              </h2>
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-xs tracking-[0.16em] text-[#1C1B18] hover:text-[#8B6B4E] transition-colors"
            >
              <span>설계 · 감리 프로세스 자세히 보기</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* 3 Service Pillars */}
          <div className="grid grid-cols-1 divide-y divide-[#DDD6C9] border-b border-[#DDD6C9] lg:grid-cols-3 lg:divide-y-0 lg:divide-x">
            {servicePillars.map((pillar) => (
              <div
                key={pillar.number}
                className="py-10 lg:px-9 lg:first:pl-0 lg:last:pr-0"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl text-[#8B6B4E]">
                    {pillar.number}
                  </span>
                  <span className="text-[10px] tracking-[0.18em] text-[#8E877D]">
                    {pillar.englishTitle}
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-xl font-medium text-[#1C1B18] break-keep">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#5C574F] break-keep">
                  {pillar.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {pillar.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="border border-[#DDD6C9] px-2.5 py-1 text-[11px] text-[#5C574F]"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* 4-Step Compact Process */}
          <div className="mt-14">
            <p className="text-[11px] tracking-[0.22em] text-[#8E877D] uppercase">
              DESIGN & SUPERVISION PROCESS
            </p>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {designProcess.map((item) => (
                <div
                  key={item.step}
                  className="border border-[#DDD6C9] bg-[#EFECE4]/45 p-6"
                >
                  <div className="flex items-baseline justify-between">
                    <span className="font-display text-2xl text-[#8B6B4E]">
                      {item.step}
                    </span>
                    <span className="text-[11px] text-[#8E877D]">
                      {item.duration}
                    </span>
                  </div>
                  <h4 className="mt-4 font-serif text-lg font-medium text-[#1C1B18] break-keep">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-xs leading-6 text-[#5C574F] break-keep">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Consultation CTA Section */}
      <section className="bg-[#EFECE4]">
        <div className="mx-auto max-w-[1380px] px-6 py-20 md:px-10 md:py-24">
          <div className="flex flex-col items-start justify-between gap-8 border border-[#DDD6C9] bg-[#F7F4EE] p-8 md:flex-row md:items-center md:p-14">
            <div className="max-w-2xl">
              <p className="text-[11px] tracking-[0.24em] text-[#8B6B4E] uppercase">
                START YOUR NEXT CHAPTER
              </p>
              <h2 className="mt-3 font-serif text-2xl font-medium leading-snug text-[#1C1B18] md:text-3xl break-keep">
                대지와 기존 건물에 담긴 다음 가능성을 함께 그려볼까요?
              </h2>
              <p className="mt-3 text-sm leading-7 text-[#5C574F] break-keep">
                리모델링 타당성 검토부터 신축 설계, 공공·문화 공간 및 책임
                감리 상담까지. 아직 막연한 구상 단계라도 편하게 이야기를
                들려주세요.
              </p>
            </div>

            <Link
              href="/contact"
              className="shrink-0 inline-flex items-center gap-2.5 bg-[#1C1B18] px-8 py-4 text-xs tracking-[0.16em] text-[#F7F4EE] transition-colors hover:bg-[#8B6B4E]"
            >
              <span>건축 상담 예약하기</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
