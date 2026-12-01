import type { Metadata } from "next";
import { getProjects } from "@/lib/notion";
import { WorksGallery } from "@/components/WorksGallery";
import { FieldCareerArchive } from "@/components/FieldCareerArchive";

export const metadata: Metadata = {
  title: "WORKS",
  description:
    "리프 건축사사무소의 공공건축 공사감독 실적, 리모델링·재생 건축 포트폴리오 및 민간 대형 건설현장 시공 이력입니다.",
};

export default async function WorksPage() {
  const projects = await getProjects();
  return (
    <div className="bg-[#F7F4EE] text-[#1C1B18]">
      <section className="border-b border-[#DDD6C9]">
        <div className="mx-auto max-w-[1380px] px-6 py-16 md:px-10 md:py-24">
          <div className="max-w-3xl pb-12">
            <p className="text-[11px] tracking-[0.24em] text-[#8B6B4E] uppercase">
              WORKS ARCHIVE
            </p>
            <h1 className="mt-4 font-serif text-4xl font-medium leading-tight text-[#1C1B18] md:text-5xl break-keep">
              공간의 다음 시간을 여는 작업들
            </h1>
            <p className="mt-5 text-sm leading-7 text-[#5C574F] md:text-base md:leading-8 break-keep">
              직접 공사감독을 수행해 완공한 공공청사·도서관·문화시설부터
              리모델링·재생 설계 제안, 그리고 10년 현장 시공 이력까지 리프
              건축사사무소의 실무 기록을 소개합니다.
            </p>
          </div>

          <WorksGallery projects={projects} />
        </div>
      </section>

      <FieldCareerArchive backgroundVariant="secondary" />
    </div>
  );
}
