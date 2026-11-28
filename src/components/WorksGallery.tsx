"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  Project,
  ProjectCategory,
  projectCategories,
} from "@/data/projects";

interface WorksGalleryProps {
  projects: Project[];
}

type FilterOption = "전체" | "공사감독 수행" | ProjectCategory;

export function WorksGallery({ projects }: WorksGalleryProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<FilterOption>("전체");

  const filteredProjects =
    selectedCategory === "전체"
      ? projects
      : selectedCategory === "공사감독 수행"
        ? projects.filter((project) => project.recordType === "공사감독 수행")
        : projects.filter((project) => project.category === selectedCategory);

  const getCount = (category: FilterOption) => {
    if (category === "전체") return projects.length;
    if (category === "공사감독 수행") {
      return projects.filter((p) => p.recordType === "공사감독 수행").length;
    }
    return projects.filter((p) => p.category === category).length;
  };

  return (
    <div>
      {/* Filter Tabs */}
      <div
        className="flex flex-wrap items-center gap-x-8 gap-y-3 border-b border-[#DDD6C9] pb-4"
        role="tablist"
        aria-label="프로젝트 유형 필터"
      >
        {projectCategories.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(category)}
              className={`group relative pb-2 text-sm transition-colors ${
                isActive
                  ? "text-[#1C1B18] font-medium"
                  : "text-[#8E877D] hover:text-[#1C1B18]"
              }`}
            >
              <span>{category}</span>
              <span className="ml-1.5 font-display text-xs text-[#8B6B4E]">
                {getCount(category)}
              </span>
              <span
                className={`absolute bottom-0 left-0 h-[1.5px] bg-[#8B6B4E] transition-all duration-300 ${
                  isActive ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Architectural Project Grid */}
      <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2">
        {filteredProjects.map((project) => {
          const isSupervised = project.recordType === "공사감독 수행";
          return (
            <Link
              key={project.slug}
              href={`/works/${project.slug}`}
              className="group block"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#DDD6C9] bg-[#EFECE4]">
                <Image
                  src={project.coverImage}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <span
                  className={`absolute top-3 left-3 px-2.5 py-1 text-[10px] tracking-[0.14em] backdrop-blur-sm ${
                    isSupervised
                      ? "bg-[#1C1B18]/85 text-[#F7F4EE]"
                      : "border border-[#DDD6C9] bg-[#F7F4EE]/90 text-[#5C574F]"
                  }`}
                >
                  {project.recordType}
                </span>
                {project.beforeImage && (
                  <span className="absolute bottom-3 left-3 bg-[#1C1B18]/80 px-2.5 py-1 text-[10px] tracking-[0.16em] text-[#F7F4EE]">
                    BEFORE / AFTER 비교 가능
                  </span>
                )}
              </div>

              <div className="mt-5 border-b border-[#DDD6C9] pb-6">
                <div className="flex items-center justify-between text-xs text-[#8E877D]">
                  <div className="flex items-center gap-3">
                    <span className="font-display text-base text-[#8B6B4E]">
                      {project.number}
                    </span>
                    <span className="h-3 w-[1px] bg-[#DDD6C9]" />
                    <span>{project.category}</span>
                  </div>
                  <span className="font-display text-sm tracking-wider">
                    {project.year}
                  </span>
                </div>

                <div className="mt-3 flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-serif text-xl md:text-2xl font-medium text-[#1C1B18] group-hover:text-[#8B6B4E] transition-colors break-keep">
                      {project.title}
                    </h2>
                    <p className="mt-1 text-xs tracking-[0.08em] text-[#8E877D]">
                      {project.location} · {project.area}
                    </p>
                  </div>
                  <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-[#8E877D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1C1B18]" />
                </div>

                <p className="mt-3 text-sm leading-7 text-[#5C574F] line-clamp-2 break-keep">
                  {project.summary}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
