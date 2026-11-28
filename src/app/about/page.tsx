import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cmServices, designProcess, siteConfig, studioValues } from "@/data/site";
import { FieldCareerArchive } from "@/components/FieldCareerArchive";

export const metadata: Metadata = {
  title: "ABOUT",
  description:
    "공공건축 공사감독 12년·현장 시공 10년 경력의 CM 전문가 김일호 대표 건축사·건축시공기술사 소개 및 건설사업관리·설계 프로세스입니다.",
};

export default function AboutPage() {
  const studioFacts = [
    { label: "국문 상호", value: siteConfig.name },
    { label: "영문 브랜드", value: siteConfig.englishName },
    {
      label: "네이밍 의미",
      value: "RE (다시) + AF (After · 앞으로 · 도전 · 시작)",
    },
    {
      label: "대표 자격",
      value: siteConfig.representative.credentials.join(" · "),
    },
    { label: "실무 경력", value: siteConfig.representative.experienceSummary },
    {
      label: "주요 분야",
      value: "리모델링 · 재생 건축 · 공공·문화 · 근린생활시설 · 책임 감리",
    },
    { label: "수행 지역", value: siteConfig.contact.serviceArea },
  ];

  return (
    <div className="bg-[#F7F4EE] text-[#1C1B18]">
      {/* Intro Banner */}
      <section className="border-b border-[#DDD6C9]">
        <div className="mx-auto max-w-[1380px] px-6 py-16 md:px-10 md:py-24">
          <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[11px] tracking-[0.24em] text-[#8B6B4E] uppercase">
                ABOUT REAF ARCHITECTS
              </p>
              <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.32] text-[#1C1B18] md:text-5xl break-keep">
                다시(RE) 읽고,
                <br />
                앞으로(AF) 나아가는 건축
              </h1>
              <p className="mt-6 max-w-2xl text-sm leading-8 text-[#5C574F] md:text-base break-keep">
                리프 건축사사무소(REAF Architects)는 공공건축 공사감독 12년과
                건설현장 시공 10년, 총 22년의 건설사업관리(CM) 실무 위에서
                출발했습니다. 건축사(설계)와 건축시공기술사(시공·품질)의 시각을
                함께 갖추어, 낡은 건물을 살리는 리모델링부터 공공·문화·근린생활시설
                설계와 건축주 대리 CM까지 하자 없이 단단한 공간을 만듭니다.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#DDD6C9] bg-[#EFECE4]">
                <Image
                  src="/images/projects/euljiro-atelier-interior.jpg"
                  alt="리프 건축사사무소 공간 감성"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Values */}
      <section className="border-b border-[#DDD6C9] bg-[#EFECE4]/60">
        <div className="mx-auto max-w-[1380px] px-6 py-20 md:px-10 md:py-24">
          <p className="text-[11px] tracking-[0.24em] text-[#8B6B4E] uppercase">
            CORE VALUES
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium text-[#1C1B18] break-keep">
            리프가 공간을 대하는 세 가지 태도
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {studioValues.map((val) => (
              <div
                key={val.index}
                className="border border-[#DDD6C9] bg-[#F7F4EE] p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-baseline justify-between border-b border-[#DDD6C9] pb-4">
                    <span className="font-display text-3xl text-[#8B6B4E]">
                      {val.index}
                    </span>
                    <span className="text-[10px] tracking-[0.18em] text-[#8E877D]">
                      {val.english}
                    </span>
                  </div>
                  <h3 className="mt-6 font-serif text-xl font-medium text-[#1C1B18] break-keep">
                    {val.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#5C574F] break-keep">
                    {val.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Representative & Studio Facts */}
      <section className="border-b border-[#DDD6C9]">
        <div className="mx-auto max-w-[1380px] px-6 py-20 md:px-10 md:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-[11px] tracking-[0.24em] text-[#8B6B4E] uppercase">
                  PRINCIPAL ARCHITECT
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium text-[#1C1B18]">
                  {siteConfig.representative.name}{" "}
                  <span className="block sm:inline text-base font-normal text-[#5C574F]">
                    {siteConfig.representative.title}
                  </span>
                </h2>
                <p className="mt-2 text-xs font-medium tracking-[0.08em] text-[#8B6B4E]">
                  {siteConfig.representative.experienceSummary}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {siteConfig.representative.credentials.map((cred) => (
                  <span
                    key={cred}
                    className="border border-[#1C1B18]/30 bg-[#EFECE4] px-3 py-1 text-xs font-medium text-[#1C1B18]"
                  >
                    {cred}
                  </span>
                ))}
              </div>

              <p className="text-sm leading-8 text-[#5C574F] break-keep">
                {siteConfig.representative.bio}
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-4">
                <a
                  href={siteConfig.contact.blog}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border-b border-[#1C1B18] pb-1 text-xs tracking-[0.12em] text-[#1C1B18] hover:border-[#8B6B4E] hover:text-[#8B6B4E] transition-colors"
                >
                  <span>현장·시공 노트 블로그 (blog.naver.com/reaf15)</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-10">
              <figure>
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#DDD6C9] bg-[#EFECE4]">
                  <Image
                    src="/images/projects/real/toegyewon-supervision.jpg"
                    alt="퇴계원읍 종합행정타운 현장 공사감독 점검 모습"
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-2.5 text-xs text-[#8E877D]">
                  퇴계원읍 종합행정타운 준공 전 외부 계단석·경계부 현장 공사감독 점검
                </figcaption>
              </figure>

              <div>
                <p className="text-[11px] tracking-[0.24em] text-[#8E877D] uppercase">
                  STUDIO PROFILE
                </p>
                <dl className="mt-4 divide-y divide-[#DDD6C9] border-y border-[#DDD6C9]">
                  {studioFacts.map((fact) => (
                    <div
                      key={fact.label}
                      className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4 text-sm"
                    >
                      <dt className="text-xs tracking-[0.08em] text-[#8E877D]">
                        {fact.label}
                      </dt>
                      <dd className="sm:col-span-2 text-[#1C1B18] break-keep">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Field Construction Career Archive (7 Major Private Projects) */}
      <FieldCareerArchive backgroundVariant="primary" />

      {/* CM Specialty Section */}
      <section className="border-b border-[#DDD6C9] bg-[#EFECE4]/40">
        <div className="mx-auto max-w-[1380px] px-6 py-20 md:px-10 md:py-24">
          <div className="max-w-2xl">
            <p className="text-[11px] tracking-[0.24em] text-[#8B6B4E] uppercase">
              REAF CM · CONSTRUCTION MANAGEMENT
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#1C1B18] break-keep">
              공공건축 공사감독 경험 기반 CM 전문 영역
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#5C574F] break-keep">
              건축주가 가장 막막해하는 공사비 적정성, 도면·내역서 누락, 시공
              품질과 하자 문제를 발주처 공사감독 및 시공기술사의 눈으로 사전에
              방어하고 관리합니다.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-px border border-[#DDD6C9] bg-[#DDD6C9] md:grid-cols-2">
            {cmServices.map((service) => (
              <div key={service.index} className="bg-[#F7F4EE] p-8 md:p-10">
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-2xl text-[#8B6B4E]">
                    {service.index}
                  </span>
                  <span className="text-[10px] tracking-[0.18em] text-[#8E877D]">
                    {service.english}
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-xl font-medium text-[#1C1B18] break-keep">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#5C574F] break-keep">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed 4-Step Process */}
      <section className="border-b border-[#DDD6C9]">
        <div className="mx-auto max-w-[1380px] px-6 py-20 md:px-10 md:py-24">
          <div className="max-w-2xl">
            <p className="text-[11px] tracking-[0.24em] text-[#8B6B4E] uppercase">
              WORKFLOW
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#1C1B18] break-keep">
              설계부터 감리까지, 투명한 4단계 협업
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#5C574F] break-keep">
              처음 땅이나 건물을 마주하는 순간부터 사용승인을 받는 날까지, 각
              단계의 목표와 산출물을 건축주와 투명하게 공유합니다.
            </p>
          </div>

          <div className="mt-12 divide-y divide-[#DDD6C9] border-y border-[#DDD6C9]">
            {designProcess.map((step) => (
              <div
                key={step.step}
                className="grid grid-cols-1 gap-6 py-9 lg:grid-cols-12 lg:items-start"
              >
                <div className="lg:col-span-3 flex items-baseline gap-4">
                  <span className="font-display text-3xl text-[#8B6B4E]">
                    {step.step}
                  </span>
                  <div>
                    <p className="text-[10px] tracking-[0.18em] text-[#8E877D]">
                      {step.phase}
                    </p>
                    <h3 className="mt-1 font-serif text-xl font-medium text-[#1C1B18]">
                      {step.title}
                    </h3>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-sm leading-7 text-[#5C574F] break-keep">
                    {step.summary}
                  </p>
                  <p className="mt-2 text-xs text-[#8E877D]">
                    예상 기간: {step.duration}
                  </p>
                </div>

                <div className="lg:col-span-4 flex flex-wrap gap-2 lg:justify-end">
                  {step.deliverables.map((d) => (
                    <span
                      key={d}
                      className="border border-[#DDD6C9] bg-[#EFECE4]/60 px-3 py-1.5 text-xs text-[#1C1B18]"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex justify-end">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 bg-[#1C1B18] px-7 py-3.5 text-xs tracking-[0.16em] text-[#F7F4EE] transition-colors hover:bg-[#8B6B4E]"
            >
              <span>프로젝트 상담 요청하기</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
