"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { ReafLogo } from "@/components/ReafLogo";

const navLinks = [
  { href: "/works", label: "WORKS", korLabel: "작업" },
  { href: "/about", label: "ABOUT", korLabel: "소개" },
  { href: "/contact", label: "CONTACT", korLabel: "상담" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#DDD6C9] bg-[#F7F4EE]/92 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-[1380px] items-center justify-between px-6 md:px-10">
        <ReafLogo variant="light" />

        {/* Desktop Navigation */}
        <nav
          className="hidden md:flex items-center gap-10"
          aria-label="주요 메뉴"
        >
          {navLinks.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(`${item.href}/`));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative flex items-baseline gap-2 py-2 text-xs tracking-[0.18em] transition-colors ${
                  isActive
                    ? "text-[#1C1B18] font-medium"
                    : "text-[#5C574F] hover:text-[#1C1B18]"
                }`}
              >
                <span>{item.label}</span>
                <span className="text-[11px] tracking-normal text-[#8E877D] group-hover:text-[#8B6B4E] transition-colors">
                  {item.korLabel}
                </span>
                <span
                  className={`absolute bottom-0 left-0 h-[1.5px] bg-[#8B6B4E] transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}

          <Link
            href="/contact"
            className="ml-2 inline-flex items-center gap-1.5 border border-[#1C1B18] px-4 py-2 text-xs tracking-[0.1em] text-[#1C1B18] transition-colors hover:bg-[#1C1B18] hover:text-[#F7F4EE]"
          >
            <span>프로젝트 문의</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex md:hidden items-center justify-center p-2 text-[#1C1B18] border border-[#DDD6C9]"
          aria-label={mobileOpen ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-20 bottom-0 z-50 flex flex-col justify-between bg-[#F7F4EE] px-6 py-10 md:hidden border-t border-[#DDD6C9]">
          <nav className="flex flex-col divide-y divide-[#DDD6C9]" aria-label="모바일 메뉴">
            {navLinks.map((item) => {
              const isActive =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-baseline justify-between py-6"
                >
                  <span
                    className={`font-display text-3xl tracking-[0.14em] ${
                      isActive ? "text-[#8B6B4E]" : "text-[#1C1B18]"
                    }`}
                  >
                    {item.label}
                  </span>
                  <span className="text-sm text-[#5C574F]">{item.korLabel}</span>
                </Link>
              );
            })}
          </nav>

          <div className="border-t border-[#DDD6C9] pt-6">
            <p className="font-serif text-base text-[#1C1B18] break-keep">
              다시, 앞으로 — 공간의 다음 시간을 짓다
            </p>
            <p className="mt-2 text-xs text-[#8E877D]">
              RE (다시) + AF (After · 앞으로) · 리프 건축사사무소
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
