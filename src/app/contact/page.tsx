import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { siteConfig } from "@/data/site";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "CONTACT",
  description:
    "리프 건축사사무소(REAF Architects) 건축 설계, 리모델링, 공공·문화시설 및 인테리어 상담 문의 페이지입니다.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#F7F4EE] text-[#1C1B18]">
      <section className="mx-auto max-w-[1380px] px-6 py-16 md:px-10 md:py-24">
        <div className="max-w-3xl border-b border-[#DDD6C9] pb-12">
          <p className="text-[11px] tracking-[0.24em] text-[#8B6B4E] uppercase">
            CONTACT & CONSULTATION
          </p>
          <h1 className="mt-4 font-serif text-4xl font-medium leading-tight text-[#1C1B18] md:text-5xl break-keep">
            새로운 공간의 시작,
            <br />
            함께 이야기 나누어 보세요
          </h1>
          <p className="mt-5 text-sm leading-7 text-[#5C574F] md:text-base md:leading-8 break-keep">
            신축 및 리모델링 설계, 착공 전 도면·내역서 정밀 검토, 건축주 대리
            CM(건설사업관리) 및 책임 감리까지. 보유하신 대지나 건물 주소만
            알려주셔도 22년 현장·감독 실무를 바탕으로 성실히 안내해 드립니다.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Studio Info & Guide */}
          <div className="lg:col-span-5 space-y-10">
            <div className="border border-[#DDD6C9] bg-[#EFECE4]/60 p-8 space-y-6">
              <p className="text-[11px] tracking-[0.2em] text-[#8B6B4E] uppercase">
                OFFICE INFORMATION
              </p>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8B6B4E]" />
                  <div>
                    <p className="font-medium text-[#1C1B18]">
                      {siteConfig.contact.address}
                    </p>
                    <p className="mt-1 text-xs leading-6 text-[#5C574F] break-keep">
                      {siteConfig.contact.addressDetail}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#8B6B4E]" />
                  <div>
                    <p className="text-[#1C1B18]">{siteConfig.contact.phone}</p>
                    <p className="mt-0.5 text-xs text-[#5C574F]">
                      직통 · {siteConfig.contact.mobile}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#8B6B4E]" />
                  <p className="text-[#1C1B18] break-all">
                    {siteConfig.contact.email}
                  </p>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#8B6B4E]" />
                  <p className="text-[#5C574F]">{siteConfig.contact.hours}</p>
                </div>
              </div>
            </div>

            <div className="border-t border-[#DDD6C9] pt-8">
              <p className="text-xs font-medium tracking-[0.14em] text-[#1C1B18]">
                사전 상담 시 준비하시면 좋은 내용
              </p>
              <ul className="mt-4 space-y-2.5 text-sm leading-7 text-[#5C574F] break-keep">
                <li>01. 대지 또는 기존 건물의 지번 주소</li>
                <li>02. 희망하시는 공간의 용도와 규모 (예: 1층 상가 + 상부 작업실)</li>
                <li>03. 생각하고 계신 대략적인 공사 예산과 입주 목표 시기</li>
                <li>04. 참고하고 계신 공간 분위기 사진이나 메모 (있으실 경우)</li>
              </ul>
            </div>
          </div>

          {/* Right: Consultation Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
