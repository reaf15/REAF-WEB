import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getProjectBySlugFromNotion, getProjects } from "@/lib/notion";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlugFromNotion(slug);

  if (!project) {
    return {
      title: "프로젝트를 찾을 수 없습니다",
    };
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const projects = await getProjects();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const prevProject =
    currentIndex > 0 ? projects[currentIndex - 1] : projects[projects.length - 1];
  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : projects[0];

  const isSupervised = project.recordType === "공사감독 수행";

  const specs = [
    { label: "수행 구분", value: project.recordType },
    { label: "대지 위치", value: project.location },
    { label: "주용도", value: project.program },
    { label: "규모 / 면적", value: `${project.scale} · ${project.area}` },
    { label: "준공 연도", value: project.year },
    { label: "수행 범위", value: project.scope },
    { label: "주요 재료", value: project.materials },
  ];

  return (
    <article className="bg-[#F7F4EE] text-[#1C1B18]">
      {/* Top Breadcrumb & Title */}
      <section className="mx-auto max-w-[1380px] px-6 pt-12 pb-10 md:px-10 md:pt-16">
        <Link
          href="/works"
          className="inline-flex items-center gap-2 text-xs tracking-[0.16em] text-[#5C574F] hover:text-[#1C1B18] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>WORKS 목록으로 돌아가기</span>
        </Link>

        <div className="mt-8 flex flex-col gap-4 border-b border-[#DDD6C9] pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="font-display text-lg text-[#8B6B4E]">
                {project.number}
              </span>
              <span className="h-3 w-[1px] bg-[#DDD6C9]" />
              <span className="tracking-[0.14em] text-[#5C574F]">
                {project.category}
              </span>
              <span
                className={`px-2.5 py-0.5 text-[11px] tracking-[0.12em] ${
                  isSupervised
                    ? "bg-[#1C1B18] text-[#F7F4EE]"
                    : "border border-[#DDD6C9] bg-[#EFECE4] text-[#5C574F]"
                }`}
              >
                {project.recordType}
              </span>
            </div>
            <h1 className="mt-3 font-serif text-3xl font-medium text-[#1C1B18] md:text-5xl break-keep">
              {project.title}
            </h1>
            <p className="mt-2 font-display text-sm tracking-[0.2em] text-[#8E877D] uppercase">
              {project.englishTitle}
            </p>
          </div>
          <p className="font-display text-2xl text-[#8E877D]">{project.year}</p>
        </div>
      </section>

      {/* Hero Cover Image */}
      <section className="mx-auto max-w-[1380px] px-6 md:px-10">
        <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#DDD6C9] bg-[#EFECE4]">
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            priority
            sizes="(max-width: 1380px) 100vw, 1380px"
            className="object-cover"
          />
        </div>
      </section>

      {/* Architectural Specs & RE/AF Narrative */}
      <section className="mx-auto max-w-[1380px] px-6 py-16 md:px-10 md:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Specification Table */}
          <div className="lg:col-span-5">
            <p className="text-[11px] tracking-[0.22em] text-[#8B6B4E] uppercase">
              PROJECT OVERVIEW
            </p>
            <dl className="mt-6 divide-y divide-[#DDD6C9] border-y border-[#DDD6C9]">
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="grid grid-cols-3 gap-4 py-4 text-sm"
                >
                  <dt className="text-xs tracking-[0.08em] text-[#8E877D]">
                    {spec.label}
                  </dt>
                  <dd className="col-span-2 text-[#1C1B18] break-keep">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right: Summary & RE -> AF Story */}
          <div className="lg:col-span-7 space-y-10">
            <div>
              <p className="text-[11px] tracking-[0.22em] text-[#8B6B4E] uppercase">
                {isSupervised ? "SUPERVISION RECORD" : "DESIGN STATEMENT"}
              </p>
              <p className="mt-4 font-serif text-xl leading-relaxed text-[#1C1B18] md:text-2xl break-keep">
                {project.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 border-t border-[#DDD6C9] pt-8 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium tracking-[0.16em] text-[#8E877D]">
                  {isSupervised ? "RE · 현장의 조건과 과제" : "RE · 기존 공간의 진단"}
                </p>
                <p className="mt-3 text-sm leading-7 text-[#5C574F] break-keep">
                  {project.beforeNote}
                </p>
              </div>
              <div className="sm:border-l sm:border-[#DDD6C9] sm:pl-8">
                <p className="text-xs font-medium tracking-[0.16em] text-[#8B6B4E]">
                  {isSupervised ? "AF · 공사감독 및 완공 해법" : "AF · 리프의 해법"}
                </p>
                <p className="mt-3 text-sm leading-7 text-[#1C1B18] break-keep">
                  {project.afterNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Before / After Comparison (if available) */}
      {project.beforeImage && (
        <section className="border-y border-[#DDD6C9] bg-[#EFECE4] py-16 md:py-24">
          <div className="mx-auto max-w-[1100px] px-6 md:px-10">
            <div className="mb-8">
              <p className="text-[11px] tracking-[0.22em] text-[#8B6B4E] uppercase">
                RE → AF TRANSFORMATION
              </p>
              <h2 className="mt-2 font-serif text-2xl font-medium text-[#1C1B18] md:text-3xl break-keep">
                {isSupervised ? "시공 전·후 현장 비교" : "리모델링 전·후 공간 비교"}
              </h2>
            </div>
            <BeforeAfterSlider
              beforeImage={project.beforeImage}
              afterImage={project.coverImage}
              beforeAlt={`${project.title} 이전 단계`}
              afterAlt={`${project.title} 완공 모습`}
              beforeLabel={project.beforeLabel}
              afterLabel={project.afterLabel}
            />
          </div>
        </section>
      )}

      {/* Captioned Construction Process or Additional Gallery Visuals */}
      {project.galleryItems && project.galleryItems.length > 0 ? (
        <section className="mx-auto max-w-[1380px] px-6 py-16 md:px-10 md:py-20">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] tracking-[0.22em] text-[#8B6B4E] uppercase">
                CONSTRUCTION ARCHIVE
              </p>
              <h2 className="mt-2 font-serif text-2xl font-medium text-[#1C1B18] break-keep">
                착공부터 준공까지의 현장 기록
              </h2>
            </div>
            <p className="text-xs text-[#8E877D]">
              총 {project.galleryItems.length}장면의 시공 및 완공 사진
            </p>
          </div>
          <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2">
            {project.galleryItems.map((item, idx) => (
              <figure key={`${item.src}-${idx}`} className="group">
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#DDD6C9] bg-[#EFECE4]">
                  <Image
                    src={item.src}
                    alt={item.caption}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 border-b border-[#DDD6C9] pb-3 text-xs leading-6 text-[#5C574F] break-keep">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      ) : (
        <>
          {/* 준공·완공(AFTER) 갤러리 섹션 */}
          {(project.gallery.length > 1 ||
            (project.gallery.length > 0 &&
              Boolean(project.beforeGallery?.length))) && (
            <section className="mx-auto max-w-[1380px] px-6 py-16 md:px-10 md:py-20">
              <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-[11px] tracking-[0.22em] text-[#8B6B4E] uppercase">
                    {project.beforeGallery?.length
                      ? "AFTER · COMPLETED SPACE"
                      : "SPATIAL GALLERY"}
                  </p>
                  <h2 className="mt-2 font-serif text-2xl font-medium text-[#1C1B18] break-keep">
                    {project.beforeGallery?.length
                      ? "준공 및 완공 갤러리"
                      : "공간 갤러리"}
                  </h2>
                </div>
                <p className="text-xs text-[#8E877D]">
                  총 {project.gallery.length}장
                </p>
              </div>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                {project.gallery.map((imgSrc, idx) => (
                  <div
                    key={`${imgSrc}-${idx}`}
                    className="relative aspect-[4/3] w-full overflow-hidden border border-[#DDD6C9] bg-[#EFECE4]"
                  >
                    <Image
                      src={imgSrc}
                      alt={`${project.title} 완공 이미지 ${idx + 1}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 시공 전·공사 과정(BEFORE) 전용 분리 섹션 */}
          {project.beforeGallery && project.beforeGallery.length > 0 && (
            <section className="border-t border-[#DDD6C9] bg-[#EFECE4]/55">
              <div className="mx-auto max-w-[1380px] px-6 py-16 md:px-10 md:py-20">
                <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-[11px] tracking-[0.22em] text-[#8E877D] uppercase">
                      BEFORE · EXISTING & CONSTRUCTION
                    </p>
                    <h2 className="mt-2 font-serif text-2xl font-medium text-[#1C1B18] break-keep">
                      시공 전 및 공사 과정 기록
                    </h2>
                  </div>
                  <p className="text-xs text-[#8E877D]">
                    총 {project.beforeGallery.length}장
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  {project.beforeGallery.map((imgSrc, idx) => (
                    <div
                      key={`before-${imgSrc}-${idx}`}
                      className="relative aspect-[4/3] w-full overflow-hidden border border-[#DDD6C9] bg-[#E6E0D4]"
                    >
                      <Image
                        src={imgSrc}
                        alt={`${project.title} 시공 전·과정 이미지 ${idx + 1}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}
        </>
      )}

      {/* Previous / Next Project Navigation */}
      <section className="border-t border-[#DDD6C9] bg-[#EFECE4]/50">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 divide-y divide-[#DDD6C9] sm:grid-cols-2 sm:divide-y-0 sm:divide-x">
          <Link
            href={`/works/${prevProject.slug}`}
            className="group flex flex-col justify-between p-8 md:p-12 hover:bg-[#EFECE4] transition-colors"
          >
            <span className="inline-flex items-center gap-2 text-xs tracking-[0.16em] text-[#8E877D]">
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
              PREVIOUS PROJECT
            </span>
            <span className="mt-3 font-serif text-xl font-medium text-[#1C1B18] group-hover:text-[#8B6B4E] transition-colors break-keep">
              {prevProject.number}. {prevProject.title}
            </span>
          </Link>

          <Link
            href={`/works/${nextProject.slug}`}
            className="group flex flex-col items-end justify-between p-8 text-right md:p-12 hover:bg-[#EFECE4] transition-colors"
          >
            <span className="inline-flex items-center gap-2 text-xs tracking-[0.16em] text-[#8E877D]">
              NEXT PROJECT
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </span>
            <span className="mt-3 font-serif text-xl font-medium text-[#1C1B18] group-hover:text-[#8B6B4E] transition-colors break-keep">
              {nextProject.number}. {nextProject.title}
            </span>
          </Link>
        </div>
      </section>
    </article>
  );
}
