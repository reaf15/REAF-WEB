import Link from "next/link";
import { ReafLogo } from "@/components/ReafLogo";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-[#1A1917] text-[#F7F4EE] border-t border-[#2E2B26]">
      <div className="mx-auto max-w-[1380px] px-6 py-16 md:px-10 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand & Philosophy */}
          <div className="md:col-span-5 flex flex-col justify-between">
            <div>
              <ReafLogo variant="dark" />
              <p className="mt-6 font-serif text-lg leading-relaxed text-[#E5DFD3] break-keep">
                {siteConfig.slogan}
              </p>
              <p className="mt-3 max-w-sm text-sm leading-7 text-[#A39C90] break-keep">
                기존 공간의 시간을 다시(RE) 읽고, 완공 이후(AF)의 삶을 여는
                리모델링·재생 및 공공·문화 건축사사무소입니다.
              </p>
            </div>

            <div className="mt-8 inline-flex items-center gap-4 text-xs tracking-[0.18em] text-[#8E877D]">
              <span>RE : 다시</span>
              <span className="h-[1px] w-6 bg-[#5C574F]" />
              <span>AF : 앞으로</span>
            </div>
          </div>

          {/* Sitemap */}
          <div className="md:col-span-3">
            <p className="text-[11px] tracking-[0.2em] text-[#8E877D] uppercase">
              NAVIGATION
            </p>
            <ul className="mt-5 space-y-3 text-sm text-[#D6CFC2]">
              <li>
                <Link
                  href="/"
                  className="hover:text-[#DFC4A6] transition-colors"
                >
                  Home · 홈
                </Link>
              </li>
              <li>
                <Link
                  href="/works"
                  className="hover:text-[#DFC4A6] transition-colors"
                >
                  Works · 프로젝트
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-[#DFC4A6] transition-colors"
                >
                  About · 사무소 소개
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-[#DFC4A6] transition-colors"
                >
                  Contact · 건축 상담
                </Link>
              </li>
            </ul>
          </div>

          {/* Office Contact Info */}
          <div className="md:col-span-4">
            <p className="text-[11px] tracking-[0.2em] text-[#8E877D] uppercase">
              STUDIO INFO
            </p>
            <dl className="mt-5 space-y-3 text-sm text-[#D6CFC2]">
              <div>
                <dt className="text-xs text-[#8E877D]">주소</dt>
                <dd className="mt-0.5 break-keep">{siteConfig.contact.address}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#8E877D]">전화</dt>
                <dd className="mt-0.5">
                  {siteConfig.contact.phone} (직통 · {siteConfig.contact.mobile})
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#8E877D]">이메일</dt>
                <dd className="mt-0.5">{siteConfig.contact.email}</dd>
              </div>
              <div className="pt-1">
                <dt className="text-xs text-[#8E877D]">운영 시간</dt>
                <dd className="mt-0.5 text-[#A39C90]">{siteConfig.contact.hours}</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-14 flex flex-col gap-3 border-t border-[#2E2B26] pt-8 text-xs text-[#8E877D] sm:flex-row sm:items-center sm:justify-between">
          <p>{siteConfig.copyright}</p>
          <p>
            {siteConfig.name} · {siteConfig.representative.licenseNote}
          </p>
        </div>
      </div>
    </footer>
  );
}
