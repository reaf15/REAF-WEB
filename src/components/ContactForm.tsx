"use client";

import { useState } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";

const projectTypes = [
  "CM(건설사업관리) · 도면/내역서 검토",
  "리모델링 · 재생 건축",
  "신축 (공공·문화·근생)",
  "공간 인테리어 · 사전 타당성 상담",
] as const;

const budgetRanges = [
  "1억 원 미만 (소규모 인테리어)",
  "1억 – 3억 원",
  "3억 – 7억 원",
  "7억 – 15억 원",
  "15억 원 이상 · 공공 프로젝트",
  "미정 (상담 후 조율)",
] as const;

interface FormState {
  projectType: string;
  name: string;
  phone: string;
  email: string;
  location: string;
  budget: string;
  message: string;
}

const initialFormState: FormState = {
  projectType: projectTypes[0],
  name: "",
  phone: "",
  email: "",
  location: "",
  budget: budgetRanges[5],
  message: "",
};

/**
 * 건축 상담 문의 폼 컴포넌트
 * 현재는 클라이언트 단에서 입력 검증 및 접수 요약 화면을 보여줍니다.
 * 추후 실제 메일 발송/DB 저장이 필요하면 /api/contact Route Handler 또는 Formspree 등을 연결해 주세요.
 */
export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialFormState);
  const [error, setError] = useState<string>("");
  const [submitted, setSubmitted] = useState<FormState | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) {
      setError("성함, 연락처, 프로젝트 내용은 필수 입력 항목입니다.");
      return;
    }
    setError("");
    setSubmitted(form);
  };

  if (submitted) {
    return (
      <div className="border border-[#DDD6C9] bg-[#EFECE4]/60 p-8 md:p-10">
        <div className="flex items-center gap-3 text-[#8B6B4E]">
          <CheckCircle2 className="h-6 w-6" />
          <span className="text-xs tracking-[0.2em] uppercase">
            INQUIRY RECEIVED
          </span>
        </div>

        <h3 className="mt-4 font-serif text-2xl font-medium text-[#1C1B18] break-keep">
          {submitted.name}님의 건축 상담 요청이 정리되었습니다.
        </h3>
        <p className="mt-3 text-sm leading-7 text-[#5C574F] break-keep">
          보내주신 내용을 바탕으로 대지 및 기존 건물 조건을 사전에 살펴본 뒤,
          영업일 기준 1–2일 이내에 연락드리겠습니다.
        </p>

        <dl className="mt-8 divide-y divide-[#DDD6C9] border-y border-[#DDD6C9] text-sm">
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-[#8E877D]">상담 분야</dt>
            <dd className="text-[#1C1B18] font-medium">{submitted.projectType}</dd>
          </div>
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-[#8E877D]">연락처</dt>
            <dd className="text-[#1C1B18]">{submitted.phone}</dd>
          </div>
          {submitted.location && (
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[#8E877D]">대상지 위치</dt>
              <dd className="text-[#1C1B18]">{submitted.location}</dd>
            </div>
          )}
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-[#8E877D]">예상 예산</dt>
            <dd className="text-[#1C1B18]">{submitted.budget}</dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={() => {
            setSubmitted(null);
            setForm(initialFormState);
          }}
          className="mt-8 inline-flex items-center gap-2 border border-[#1C1B18] px-5 py-3 text-xs tracking-[0.14em] text-[#1C1B18] hover:bg-[#1C1B18] hover:text-[#F7F4EE] transition-colors"
        >
          새로운 문의 작성하기
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-[#DDD6C9] bg-[#F7F4EE] p-7 md:p-10 space-y-8"
      noValidate
    >
      {/* Project Type Pills */}
      <div>
        <label className="block text-xs tracking-[0.16em] text-[#5C574F] uppercase">
          01 · 상담 프로젝트 유형
        </label>
        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {projectTypes.map((type) => {
            const active = form.projectType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => setForm({ ...form, projectType: type })}
                className={`border px-4 py-3 text-left text-sm transition-colors ${
                  active
                    ? "border-[#1C1B18] bg-[#1C1B18] text-[#F7F4EE]"
                    : "border-[#DDD6C9] bg-transparent text-[#5C574F] hover:border-[#8B6B4E] hover:text-[#1C1B18]"
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>
      </div>

      {/* Contact Fields */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs tracking-[0.12em] text-[#5C574F]"
          >
            성함 / 기관명 <span className="text-[#8B6B4E]">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            required
            placeholder="홍길동"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="mt-2 w-full border-b border-[#DDD6C9] bg-transparent py-2.5 text-sm text-[#1C1B18] placeholder:text-[#A39C90] focus:border-[#1C1B18] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs tracking-[0.12em] text-[#5C574F]"
          >
            연락처 <span className="text-[#8B6B4E]">*</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            placeholder="010-0000-0000"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="mt-2 w-full border-b border-[#DDD6C9] bg-transparent py-2.5 text-sm text-[#1C1B18] placeholder:text-[#A39C90] focus:border-[#1C1B18] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs tracking-[0.12em] text-[#5C574F]"
          >
            이메일
          </label>
          <input
            id="contact-email"
            type="email"
            placeholder="name@example.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="mt-2 w-full border-b border-[#DDD6C9] bg-transparent py-2.5 text-sm text-[#1C1B18] placeholder:text-[#A39C90] focus:border-[#1C1B18] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-location"
            className="block text-xs tracking-[0.12em] text-[#5C574F]"
          >
            대지 또는 기존 건물 위치
          </label>
          <input
            id="contact-location"
            type="text"
            placeholder="예: 서울 성동구 성수동"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className="mt-2 w-full border-b border-[#DDD6C9] bg-transparent py-2.5 text-sm text-[#1C1B18] placeholder:text-[#A39C90] focus:border-[#1C1B18] focus:outline-none"
          />
        </div>
      </div>

      {/* Budget Select */}
      <div>
        <label
          htmlFor="contact-budget"
          className="block text-xs tracking-[0.12em] text-[#5C574F]"
        >
          예상 공사 예산 (설계비 포함 여부 무관)
        </label>
        <select
          id="contact-budget"
          value={form.budget}
          onChange={(e) => setForm({ ...form, budget: e.target.value })}
          className="mt-2 w-full border-b border-[#DDD6C9] bg-[#F7F4EE] py-2.5 text-sm text-[#1C1B18] focus:border-[#1C1B18] focus:outline-none"
        >
          {budgetRanges.map((range) => (
            <option key={range} value={range}>
              {range}
            </option>
          ))}
        </select>
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs tracking-[0.12em] text-[#5C574F]"
        >
          프로젝트 소개 및 문의 내용 <span className="text-[#8B6B4E]">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          placeholder="건물 규모(연면적·층수), 희망 용도, 착공 희망 시기 등 편하게 적어주시면 더욱 알찬 상담이 가능합니다."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="mt-2 w-full border border-[#DDD6C9] bg-transparent p-3.5 text-sm leading-7 text-[#1C1B18] placeholder:text-[#A39C90] focus:border-[#1C1B18] focus:outline-none"
        />
      </div>

      {error && (
        <p role="alert" className="text-xs text-[#9E3F2B]">
          {error}
        </p>
      )}

      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-[#8E877D]">
          * 접수된 정보는 건축 상담 목적으로만 사용됩니다.
        </p>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2.5 bg-[#1C1B18] px-7 py-3.5 text-xs tracking-[0.16em] text-[#F7F4EE] transition-colors hover:bg-[#8B6B4E]"
        >
          <span>상담 신청하기</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
