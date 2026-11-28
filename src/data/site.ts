/**
 * 리프 건축사사무소 (REAF Architects) 기본 사이트 설정 및 스튜디오 정보
 * 아래 연락처, 주소, 사무소 개설 신고 번호 등은 실제 개소 정보에 맞게 수정해 주세요.
 */

export const siteConfig = {
  name: "리프 건축사사무소",
  englishName: "REAF Architects",
  shortName: "REAF",
  slogan: "다시, 앞으로 — 공간의 다음 시간을 짓다",
  englishSlogan: "Re-imagining the After",
  description:
    "공공건축 공사감독 12년 · 현장 시공 10년 경력의 CM(건설사업관리) 전문가. 건축사 · 건축시공기술사가 리모델링·재생 건축부터 공공·문화·근린생활시설 설계 및 건설사업관리(CM)까지 책임집니다.",
  philosophy: {
    re: {
      code: "RE",
      korean: "다시",
      title: "시간과 구조에 대한 정직한 읽기",
      description:
        "오래된 건축이 품고 있는 기억과 구조적 가능성을 성실히 살핍니다. 불필요한 철거 대신, 기존 공간이 지닌 고유한 결을 회복하고 새로운 쓰임을 덧입힙니다.",
    },
    af: {
      code: "AF",
      korean: "앞으로 · After",
      title: "완공 이후의 삶을 여는 도전",
      description:
        "설계와 공사의 마무리는 끝이 아니라 사람이 머무는 '그 이후(After)'의 시작입니다. 축적된 현장 감각을 바탕으로 내일의 일상이 자라는 공간을 제안합니다.",
    },
  },
  // 실제 주소·연락처로 수정해 주세요
  contact: {
    address: "서울특별시 성동구 연무장길 00, 3층",
    addressDetail: "방문 상담은 사전 예약제로 운영됩니다 (수도권 및 남양주·경기권 현장 상담 가능)",
    phone: "02-000-0000",
    mobile: "010-0000-0000",
    email: "hello@reaf-architects.kr",
    hours: "월 – 금  09:30 – 18:30 (주말·공휴일 사전 예약)",
    serviceArea: "서울 · 경기 수도권 및 전국 공공·민간 프로젝트",
    instagram: "https://instagram.com/reaf_architects",
    blog: "https://blog.naver.com/reaf15",
  },
  representative: {
    title: "대표 건축사 · 건축시공기술사 · CM 전문가",
    name: "김일호",
    licenseNote: "건축사사무소 개설 신고 제 0000-00000 호",
    credentials: ["건축사", "건축시공기술사", "건축설비산업기사", "공공건축 CM"],
    experienceSummary: "공공건축 공사감독 12년 · 현장 시공 10년 (총 22년 CM·실무)",
    bio: "건설현장 실무 시공 10년과 공공 발주처 공사감독 12년, 총 22년의 실무를 거치며 고층 주상복합·대단지 아파트·물류센터 시공부터 공공청사·도서관·문화시설 공사감독까지 전 과정을 직접 완공으로 이끌었습니다. 설계(건축사)와 시공·품질(건축시공기술사), 설비까지 아우르는 건설사업관리(CM) 전문가로서, 건축주 편에서 도면·내역서 검토부터 원가·공정·품질 관리까지 하자 없는 건축을 완성합니다.",
  },
  copyright: "© 2026 REAF Architects. All rights reserved.",
} as const;

export interface CmHighlight {
  metric: string;
  label: string;
  detail: string;
}

export const cmHighlights: CmHighlight[] = [
  {
    metric: "22년",
    label: "현장 · 감독 실무 경력",
    detail: "건설현장 시공 10년 · 공공건축 공사감독 12년",
  },
  {
    metric: "CM",
    label: "건축주 대리 건설사업관리",
    detail: "기획·설계 VE·시공사 선정·원가·품질 일괄 관리",
  },
  {
    metric: "건축사·기술사",
    label: "설계·시공 통합 전문성",
    detail: "건축사 + 건축시공기술사 + 건축설비산업기사",
  },
  {
    metric: "공공 실적",
    label: "대형 공공건축 감독 완수",
    detail: "복합청사 · 특화도서관 · 어린이문화시설 준공",
  },
];

export interface CmService {
  index: string;
  english: string;
  title: string;
  description: string;
}

export const cmServices: CmService[] = [
  {
    index: "01",
    english: "PRE-CONSTRUCTION REVIEW",
    title: "착공 전 도면 · 내역서 · 계약서 정밀 검토",
    description:
      "설계 오류와 누락 공종, 불합리한 단가 및 과다 공사비를 착공 전에 짚어내어, 시공 중 잦은 설계변경과 분쟁을 원천 차단합니다.",
  },
  {
    index: "02",
    english: "VALUE ENGINEERING & BIDDING",
    title: "설계 VE 및 시공사 선정 자문",
    description:
      "현장 시공성을 고려한 공법·자재 대안(VE)을 제시하고, 적정 공사비 검증과 공정한 시공사 입찰·계약 조건 검토를 지원합니다.",
  },
  {
    index: "03",
    english: "ON-SITE CM SUPERVISION",
    title: "공정 · 품질 · 안전 중심의 현장 CM",
    description:
      "공공건축 발주처 공사감독 기준의 단계별 검측(기초·골조·방수·외장·설비)과 기성·설계변경 적정성 심사를 통해 시공 품질을 지켜냅니다.",
  },
  {
    index: "04",
    english: "COMPLETION & DEFECT PREVENTION",
    title: "준공 · 사용승인 및 하자 예방 관리",
    description:
      "누수·단열·결로 등 주요 하자 취약 부위와 설비 시운전을 꼼꼼히 점검하고, 사용승인 이후의 장기 유지관리 기준까지 함께 정리합니다.",
  },
];

export interface FieldConstructionProject {
  index: string;
  company: string;
  title: string;
  scale: string;
  tags: string[];
  summary: string;
}

export const fieldConstructionProjects: FieldConstructionProject[] = [
  {
    index: "01",
    company: "삼환기업(주)",
    title: "용두동 동의보감 타워 신축공사",
    scale: "지하 5층 · 지상 18층 (공사비 500억)",
    tags: ["탑다운 공법", "고층 주상복합", "무사고 준공", "하자보수"],
    summary:
      "탑다운 공법의 고층 주상복합건물 현장시공을 담당하여 안전 최우선으로 무사고 준공을 완수했습니다. 준공 후 하자보수까지 직접 맡으며 시공 단계에서 놓치기 쉬운 하자 원인을 깊이 체득했습니다.",
  },
  {
    index: "02",
    company: "삼환기업(주)",
    title:
      "도시철도 7호선 건대역 출입구·환기구 이설 및 건대 능동로 상업시설 신축공사",
    scale: "복합 상업·주상복합 및 도시기반시설",
    tags: ["지하연속벽(슬러리월)", "SPS 공법", "지하철 이설 대관", "도로 확장"],
    summary:
      "지하연속벽(슬러리월)과 SPS 공법이 적용된 도심 복합시설의 공사관리를 수행하며 토공사·철골공사 핵심 기술을 축적했고, 지하철 출입구·환기구 이설 대관업무 및 도시계획 도로 확장공사를 경험했습니다.",
  },
  {
    index: "03",
    company: "삼환기업(주)",
    title: "대한생명 이천 물류창고 신축공사",
    scale: "철골철근콘크리트(SRC) · 공사비 160억 · 8개월",
    tags: ["SRC 구조", "초단기 공정", "물류시설"],
    summary:
      "철골철근콘크리트 구조의 160억 규모 대형 물류시설을 8개월 단기 공정으로 밀도 있게 관리하며 야간·집중 공정 운영으로 기한 내 준공을 이끌었습니다.",
  },
  {
    index: "04",
    company: "삼환기업(주)",
    title: "역삼동 아르누보 신축공사",
    scale: "지하 6층 · 지상 18층 주거형 오피스텔",
    tags: ["심층 지하", "주거형 오피스텔", "마감공사"],
    summary:
      "강남 도심부 지하 6층~지상 18층 규모의 주거형 오피스텔 신축 현장에서 마감공사까지 참여하며 고밀도 도심 주거 공간의 디테일과 마감 품질을 다졌습니다.",
  },
  {
    index: "05",
    company: "남양건설(주)",
    title: "남양주 진접 남양휴튼 아파트 신축공사",
    scale: "지하 1층 · 지상 20층 · 7개동 433세대",
    tags: ["공동주택", "파일공사~준공", "전 공정 수행"],
    summary:
      "대단지 공동주택 신축 현장에서 기초 파일공사부터 최종 준공까지 전 공정을 수행하며 주거 단지의 공정 연계와 품질 관리 체계를 완숙하게 익혔습니다.",
  },
  {
    index: "06",
    company: "남양건설(주)",
    title: "파주 교하 남양휴튼 아파트 신축공사",
    scale: "지하 2층 · 지상 25층 · 9개동 690세대",
    tags: ["공동주택", "도급공사", "마감~준공"],
    summary:
      "9개동 690세대 규모의 대규모 공동주택 도급공사에서 마감공사부터 준공까지 참여하여 세대 마감 품질 및 입주 전 사전점검 대응 역량을 쌓았습니다.",
  },
  {
    index: "07",
    company: "이수건설(주)",
    title: "안동 태화 브라운스톤 아파트 신축공사",
    scale: "지하 2층 · 지상 15층 · 7개동 433세대",
    tags: ["공동주택", "도급공사", "현장 시공"],
    summary:
      "7개동 433세대 규모의 공동주택 도급공사 현장 시공에 참여하여 지역 공동주택의 안정적인 시공 관리와 품질 확보에 기여했습니다.",
  },
];

export interface ServicePillar {
  number: string;
  englishTitle: string;
  title: string;
  description: string;
  keywords: string[];
}

export const servicePillars: ServicePillar[] = [
  {
    number: "01",
    englishTitle: "REGENERATION & REMODELING",
    title: "리모델링 · 재생 건축",
    description:
      "노후 근린생활시설, 주택, 구도심 건물의 구조와 법규를 정밀하게 진단하고, 기존 자산의 가치를 지키며 새로운 프로그램으로 재생합니다.",
    keywords: ["용도변경", "대수선·증축", "누수·단열 진단", "성능 개선"],
  },
  {
    number: "02",
    englishTitle: "PUBLIC, CULTURAL & COMMERCIAL",
    title: "공공 · 문화 · 근린생활시설",
    description:
      "공공청사, 도서관, 체험문화시설 등 다수의 공공건축 감독 경험을 바탕으로 동네의 풍경과 호흡하고 오래 사랑받는 문화·근린생활 공간을 만듭니다.",
    keywords: ["공공건축", "도서관·문화공간", "근린생활시설", "지역 커뮤니티"],
  },
  {
    number: "03",
    englishTitle: "CM & FIELD SUPERVISION",
    title: "CM(건설사업관리) · 책임 감리",
    description:
      "건축주의 대리인으로서 착공 전 도면·내역서 검토부터 시공사 선정, 원가·공정·품질 관리, 하자 없는 사용승인까지 전 과정을 총괄 관리합니다.",
    keywords: ["건설사업관리(CM)", "도면·내역서 검토", "원가·공정 관리", "책임 감리"],
  },
];

export interface DesignProcessStep {
  step: string;
  phase: string;
  title: string;
  duration: string;
  summary: string;
  deliverables: string[];
}

export const designProcess: DesignProcessStep[] = [
  {
    step: "01",
    phase: "CONSULTATION & DIAGNOSIS",
    title: "상담 및 현장 진단",
    duration: "1 – 2주",
    summary:
      "건축주의 목표와 예산을 경청하고, 대지 또는 기존 건물을 직접 방문해 구조·설비·방수·지반·주변 맥락을 살핍니다.",
    deliverables: ["현장 답사 리포트", "리모델링/신축 타당성 진단", "예산·일정 가이드"],
  },
  {
    step: "02",
    phase: "FEASIBILITY & CONCEPT",
    title: "기획 및 법규 검토",
    duration: "2 – 4주",
    summary:
      "건축법·지구단위계획·BF 인증 등 법적 조건을 검토하고, 공간의 콘셉트(RE→AF 방향성)와 매스 스터디를 제안합니다.",
    deliverables: ["법규·규모 검토서", "기본 평면/단면 안", "3D 매스 스터디"],
  },
  {
    step: "03",
    phase: "DESIGN DEVELOPMENT",
    title: "기본 · 실시설계",
    duration: "6 – 12주",
    summary:
      "구조·기계·전기 엔지니어링과 긴밀히 협업하여 시공 오차와 하자를 줄이는 상세 도면과 내역서·마감재 사양을 확정합니다.",
    deliverables: ["건축·인테리어 상세도", "마감재 샘플 보드", "물량·공사비 내역 검토"],
  },
  {
    step: "04",
    phase: "PERMIT & CM SUPERVISION",
    title: "인허가 및 CM · 책임 감리",
    duration: "시공 전 기간",
    summary:
      "각종 인허가 및 대관 협의를 대행하고, 착공부터 사용승인까지 공공건축 감독 수준의 CM·현장 감리로 설계 의도와 시공 품질을 끝까지 구현합니다.",
    deliverables: ["건축 인허가·착공신고", "원가·공정·품질 CM 관리", "사용승인 및 사후 점검"],
  },
];

export const studioValues = [
  {
    index: "01",
    title: "현장에서 증명되는 도면",
    english: "GROUNDED PRECISION",
    description:
      "현장 시공 10년과 공사감독 12년을 통해 익힌 현장의 언어로 설계합니다. 보기 좋은 이미지에 그치지 않고, 시공성·방수·유지관리까지 빈틈없이 고려합니다.",
  },
  {
    index: "02",
    title: "과하지 않은 재료와 빛의 결",
    english: "QUIET MATERIALITY",
    description:
      "벽돌, 석재, 목재, 라임 플라스터처럼 시간이 쌓일수록 깊어지는 재료를 절제된 비례로 다루어 편안한 공간의 여운을 남깁니다.",
  },
  {
    index: "03",
    title: "함께 걷는 균형 잡힌 파트너십",
    english: "BALANCED PARTNERSHIP",
    description:
      "단단한 내실의 설계·현장 점검과 명쾌하게 길을 여는 소통·추진력이 조화를 이루어, 건축주의 막막한 과정을 든든히 동행합니다.",
  },
];
