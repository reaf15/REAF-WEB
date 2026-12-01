export type ProjectCategory =
  | "리모델링·재생"
  | "공공·문화"
  | "근린생활시설"
  | "인테리어";

export type ProjectRecordType = "공사감독 수행" | "설계 제안";

export interface GalleryItem {
  src: string;
  caption: string;
}

export interface Project {
  slug: string;
  number: string;
  title: string;
  englishTitle: string;
  category: ProjectCategory;
  recordType: ProjectRecordType;
  year: string;
  location: string;
  area: string;
  scale: string;
  program: string;
  scope: string;
  materials: string;
  featured: boolean;
  coverImage: string;
  beforeImage?: string;
  beforeLabel?: string;
  afterLabel?: string;
  /** 시공 전·공사 과정(BEFORE) 전용 이미지 목록 */
  beforeGallery?: string[];
  gallery: string[];
  galleryItems?: GalleryItem[];
  summary: string;
  beforeNote: string;
  afterNote: string;
}

export const projectCategories: Array<
  "전체" | "공사감독 수행" | ProjectCategory
> = ["전체", "공사감독 수행", "공공·문화", "리모델링·재생", "인테리어"];

/**
 * 리프 건축사사무소 포트폴리오 데이터
 * 01–05: 김일호 대표 건축사가 공공 발주처 공사감독으로 직접 수행·완공한 프로젝트
 * 06–07: 리프 건축사사무소의 리모델링·인테리어 방향성을 담은 설계 스터디
 */
export const projects: Project[] = [
  {
    slug: "toegyewon-admin-town",
    number: "01",
    title: "퇴계원읍 종합행정타운",
    englishTitle: "TOEGYEWON CIVIC & ADMINISTRATIVE TOWN",
    category: "공공·문화",
    recordType: "공사감독 수행",
    year: "2020",
    location: "경기도 남양주시 퇴계원읍 도제원로 13",
    area: "연면적 약 5,476㎡ (대지 1,818㎡)",
    scale: "지하 1층, 지상 5층",
    program: "공공 복합행정청사 (민원실 · 주민자치센터 · 대회의실)",
    scope: "발주처 공사감독 · 토목·골조·외장·인테리어 전 공정 품질 및 안전 관리",
    materials: "석재 패널, 테라코타 컬러 패널, 복층유리 커튼월, 목재 루버",
    featured: true,
    coverImage: "/images/projects/real/toegyewon-exterior-1.jpg",
    beforeImage: "/images/projects/real/toegyewon-step1-site.jpg",
    beforeLabel: "착공 · 토공사 단계",
    afterLabel: "준공 · 외관 전경",
    gallery: [
      "/images/projects/real/toegyewon-exterior-1.jpg",
      "/images/projects/real/toegyewon-interior.jpg",
    ],
    galleryItems: [
      {
        src: "/images/projects/real/toegyewon-step1-site.jpg",
        caption: "01. 착공 및 대지 조성 · 흙막이 천공 작업",
      },
      {
        src: "/images/projects/real/toegyewon-step2-excavation.jpg",
        caption: "02. 지하 터파기 및 흙막이 스트럿(STRUT) 가시설 공사",
      },
      {
        src: "/images/projects/real/toegyewon-step3-foundation.jpg",
        caption: "03. 지하 골조 완료 및 지상부 바닥 슬래브 타설",
      },
      {
        src: "/images/projects/real/toegyewon-step4-structure.jpg",
        caption: "04. 상부 철골 및 철근콘크리트 주요 구조체 시공",
      },
      {
        src: "/images/projects/real/toegyewon-step5-roof.jpg",
        caption: "05. 옥상 방수층 및 코어부 마감 공정 점검",
      },
      {
        src: "/images/projects/real/toegyewon-step6-facade.jpg",
        caption: "06. 외장 커튼월 및 석재·패널 트러스 설치",
      },
      {
        src: "/images/projects/real/toegyewon-supervision.jpg",
        caption: "07. 사용승인 전 외부 계단석 및 보도 경계 현장 감독 점검",
      },
      {
        src: "/images/projects/real/toegyewon-interior.jpg",
        caption: "08. 준공 · 5층 대회의실 앞 주민 공유 로비 및 목재 루버 마감",
      },
    ],
    summary:
      "기존 노후 면사무소 부지에 행정·복지·주민자치·문화 기능을 집약한 복합 공공청사. 착공 터파기부터 도심 인접지 흙막이 가시설, 상부 철골·커튼월 외장, 실내 목재 루버 마감까지 전 공정을 직접 공사감독하여 안전하게 완공했습니다.",
    beforeNote:
      "노후 청사의 공간 협소와 주차 부족 문제를 해결해야 했으며, 경춘선 철로 및 아파트 단지와 바로 맞닿아 있어 흙막이 가시설 변위 관리와 소음·진동 저감, 인접 민원 대응이 최우선 과제였습니다.",
    afterNote:
      "지하 흙막이부터 지붕 방수와 커튼월·외장 패널 나누기까지 단계별 현장 검측을 철저히 수행했습니다. 외부 사선 계단으로 2층 열린 테라스를 연결하고, 상층부 대회의실 라운지에 따뜻한 목재 루버를 적용해 주민들이 머무는 쾌적한 공공청사로 완성했습니다.",
  },
  {
    slug: "leeseokyoung-newmedia-library",
    number: "02",
    title: "이석영뉴미디어도서관",
    englishTitle: "LEE SEOK-YOUNG NEW MEDIA LIBRARY",
    category: "공공·문화",
    recordType: "공사감독 수행",
    year: "2020",
    location: "경기도 남양주시 화도읍 맷돌로 84",
    area: "연면적 약 4,877㎡",
    scale: "지하 1층, 지상 4층",
    program: "청소년 뉴미디어 · 음악 특화 공공도서관 (뮤직아트홀 · 스튜디오)",
    scope: "발주처 공사감독 · 기하학 입면 시공 및 음향·미디어 특수 공간 관리",
    materials: "다이아몬드 패턴 알루미늄 복합패널, 화강석 패널, 로이 복층유리",
    featured: true,
    coverImage: "/images/projects/real/leeseokyoung-library.jpg",
    gallery: ["/images/projects/real/leeseokyoung-library.jpg"],
    summary:
      "국내 최초의 청소년 뉴미디어·음악 특화 공공도서관. 상층부의 입체적인 다이아몬드 패턴 알루미늄 파사드와 개방형 열람실, 뮤직아트홀·레코딩 스튜디오 등 복합 음향 공간의 시공 정밀도를 감독하여 완공한 대표 문화건축입니다.",
    beforeNote:
      "일반 도서관과 달리 다층 오픈 보이드와 공연장(뮤직아트홀), 댄스·레코딩 스튜디오가 한 건물 안에 공존해 층간·실간 차음 성능과 상층부 비정형 입면 패널의 정밀한 줄눈 시공이 요구되었습니다.",
    afterNote:
      "외장 다이아몬드 알루미늄 패널의 목업(Mock-up) 검토와 고정 철물 검측을 통해 입면 완성도를 높이고, 내부 음향·설비 간섭을 사전 조율하여 청소년들이 자유롭게 창작하고 소통하는 지역 문화 거점으로 자리 잡았습니다.",
  },
  {
    slug: "namyangju-children-vision-center",
    number: "03",
    title: "남양주 어린이비전센터 & 라바파크",
    englishTitle: "NAMYANGJU CHILDREN'S VISION CENTER",
    category: "공공·문화",
    recordType: "공사감독 수행",
    year: "2015",
    location: "경기도 남양주시 진접읍 해밀예당1로 96",
    area: "연면적 6,949㎡ (건축면적 1,428㎡)",
    scale: "지하 1층, 지상 4층",
    program: "어린이 복합 체험전시관 · 육아종합지원센터 · 야외 라바파크",
    scope: "발주처 공사감독 · 본관 건축 및 야외 테마파크(라바파크) 조성 총괄 관리",
    materials: "세라믹 패널, 알루미늄 시트, 강화유리 커튼월, 탄성포장재",
    featured: true,
    coverImage: "/images/projects/real/vision-center-after.jpg",
    beforeImage: "/images/projects/real/vision-center-before.jpg",
    beforeLabel: "시공 중 · 라바파크 조성",
    afterLabel: "완공 · 개관 전경",
    gallery: [
      "/images/projects/real/vision-center-after.jpg",
      "/images/projects/real/vision-center-before.jpg",
      "/images/projects/real/vision-center-park.jpg",
    ],
    galleryItems: [
      {
        src: "/images/projects/real/vision-center-before.jpg",
        caption: "01. 본관 마감 및 야외 라바파크·광장 조성 시공 현장",
      },
      {
        src: "/images/projects/real/vision-center-after.jpg",
        caption: "02. 준공 및 개관 후 어린이비전센터와 라바파크 전경",
      },
      {
        src: "/images/projects/real/vision-center-park.jpg",
        caption: "03. 안전 기준을 충족해 완공된 야외 테마놀이시설 라바파크",
      },
    ],
    summary:
      "어린이 오감 체험전시관과 야외 테마놀이시설(라바파크)이 어우러진 6,949㎡ 규모의 어린이 복합문화공간. 건축 본동 공사와 야외 조형·놀이시설 설치, 어린이 안전 동선 확보까지 전 과정을 현장에서 감독했습니다.",
    beforeNote:
      "어린이 전용 시설 특성상 캔틸레버 상부 매스의 구조 안전성과 방수 마감은 물론, 야외 라바파크 놀이기구 및 바닥 탄성포장의 안전 기준, 차량·보행 동선 분리가 까다로운 현장이었습니다.",
    afterNote:
      "본동과 외부 광장의 레벨 차이를 자연스럽게 연결하고 놀이시설의 기초·고정·마감 안전을 면밀히 검측하여, 개관 이후 수많은 가족과 아이들이 안심하고 찾는 남양주의 대표 어린이 문화시설로 완성했습니다.",
  },
  {
    slug: "hopyeong-library",
    number: "04",
    title: "해피누리 노인복지관",
    englishTitle: "HAPPYNURI SENIOR WELFARE CENTER",
    category: "공공·문화",
    recordType: "공사감독 수행",
    year: "2017",
    location: "경기도 남양주시 호평동 천마산로 67",
    area: "연면적 1,907㎡ (대지 788㎡)",
    scale: "지하 1층, 지상 4층",
    program: "노인복지관 (여가·복지·건강증진 시설)",
    scope: "발주처 공사감독 · 경사지 절토부 옹벽 연계 및 친환경 복지시설 시공 관리",
    materials: "적벽돌 치장 마감, 우드 톤 복합패널, 커튼월, 옥상 태양광 설비",
    featured: true,
    coverImage: "/images/projects/real/hopyeong-library.jpg",
    gallery: ["/images/projects/real/hopyeong-library.jpg"],
    summary:
      "천마산 자락의 급경사 대지 조건을 극복하고 옹벽과 자연스럽게 어우러지도록 지은 노인복지관. 적벽돌과 목재 톤 외장재, 옥상 태양광 설비가 조화를 이루는 건축 공정을 직접 감독했습니다.",
    beforeNote:
      "대지 배면과 측면이 급경사 산지와 맞닿아 있어 흙막이·절토부 옹벽 안정성과 배수로 확보가 필수적이었으며, 협소한 788㎡ 부지 내 자재 반입과 공정 동선 관리가 매우 중요했습니다.",
    afterNote:
      "배면 옹벽 방수·배수 처리와 외단열·적벽돌 마감 품질을 꼼꼼히 검수하고, 도로변 필로티 주차 동선과 옥상 신재생에너지(태양광) 설비까지 안정적으로 마무리해 어르신들이 편리하게 이용할 수 있는 복지 공간으로 완공했습니다.",
  },
  {
    slug: "jinjeop-community-center",
    number: "05",
    title: "진접읍 주민자치센터",
    englishTitle: "JINJEOP COMMUNITY CENTER",
    category: "공공·문화",
    recordType: "공사감독 수행",
    year: "2014",
    location: "경기도 남양주시 진접읍",
    area: "연면적 3,936㎡",
    scale: "지하 1층, 지상 4층",
    program: "주민자치회관 · 다목적 대강당 · 문화강좌실",
    scope: "발주처 공사감독 · 외장 커튼월·대강당 음향 인테리어·옥상 태양광 관리",
    materials: "알루미늄 시트, 컬러 로이복층유리 커튼월, 흡음 목재 패널, 태양광 모듈",
    featured: false,
    coverImage: "/images/projects/real/jinjeop-center-exterior.jpg",
    gallery: [
      "/images/projects/real/jinjeop-center-exterior.jpg",
      "/images/projects/real/jinjeop-center-auditorium.jpg",
      "/images/projects/real/jinjeop-center-aerial.jpg",
    ],
    galleryItems: [
      {
        src: "/images/projects/real/jinjeop-center-exterior.jpg",
        caption: "01. 남측 주출입구 필로티 및 유리 커튼월 아트리움 외관",
      },
      {
        src: "/images/projects/real/jinjeop-center-auditorium.jpg",
        caption: "02. 계단식 좌석과 흡음 벽체·조명 바텐을 갖춘 다목적 대강당",
      },
      {
        src: "/images/projects/real/jinjeop-center-aerial.jpg",
        caption: "03. 대강당 지붕 태양광 발전 설비 및 옥상 휴게 테라스 항공 전경",
      },
    ],
    summary:
      "행정 기능과 지역 주민의 문화·공연 활동을 함께 담아낸 연면적 3,936㎡ 규모의 주민자치센터. 개방감 있는 아트리움 입면부터 대강당의 음향·설비 마감, 옥상 태양광 설비까지 준공을 이끌었습니다.",
    beforeNote:
      "대공간 대강당의 장스팬 구조 안전성과 잔향·흡음 음향 성능 확보, 그리고 동절기 준공을 앞둔 외부 포장 및 커튼월 기밀 시공이 핵심 관리 요소였습니다.",
    afterNote:
      "대강당 천장 조명 바텐·프로젝터 행거와 벽체 흡음재 시공 상세를 정밀 검측하고, 옥상 대공간 상부를 활용한 태양광 설비와 테라스를 균형 있게 마감해 쾌적한 주민 자치 공간을 완성했습니다.",
  },
  {
    slug: "seongsu-red-brick",
    number: "06",
    title: "성수 붉은벽돌 재생 프로젝트",
    englishTitle: "SEONGSU RED-BRICK REGENERATION",
    category: "리모델링·재생",
    recordType: "설계 제안",
    year: "2026",
    location: "서울특별시 성동구 성수동",
    area: "연면적 418.4㎡ (대지 198.0㎡)",
    scale: "지상 3층",
    program: "근린생활시설 (1층 카페 · 2-3층 스튜디오)",
    scope: "기획 · 대수선 리모델링 설계 · 인테리어 · 감리",
    materials: "기존 적벽돌 보수, 라임 플라스터, 오크 목창호, 청고벽돌",
    featured: false,
    coverImage: "/images/projects/seongsu-remodel-after.jpg",
    beforeImage: "/images/projects/seongsu-remodel-before.jpg",
    beforeLabel: "BEFORE · 기존 공간 (RE)",
    afterLabel: "AFTER · 리프의 해법 (AF)",
    gallery: [
      "/images/projects/seongsu-remodel-after.jpg",
      "/images/projects/euljiro-atelier-interior.jpg",
    ],
    summary:
      "1980년대 노후 적벽돌 근린생활시설의 구조와 벽돌 물성을 보존하면서, 1층 중정 후퇴와 수직 창호 비례 재정립을 통해 골목과 호흡하는 열린 공간으로 다시 태어난 재생 설계안.",
    beforeNote:
      "오랜 세월 덧대어진 알루미늄 창호와 외장 배관, 닫혀 있던 1층 셔터로 인해 골목과의 단절감이 컸으며, 단열 및 방수 성능 저하로 활용도가 떨어져 있던 3층 노후 조적 건물.",
    afterNote:
      "기존 적벽돌의 묵직한 결은 살리고 노후 모르타르를 정밀 보수합니다. 1층 모서리를 안으로 들이밀어 작은 햇살 중정을 내고, 상층부에는 오크·브론즈 프레임의 긴 개구부를 열어 거리와 빛이 자연스럽게 스며들게 합니다.",
  },
  {
    slug: "euljiro-atelier",
    number: "07",
    title: "을지로 햇살 아틀리에",
    englishTitle: "EULJIRO ATELIER & CAFE INTERIOR",
    category: "인테리어",
    recordType: "설계 제안",
    year: "2025",
    location: "서울특별시 중구 을지로3가",
    area: "전용면적 132.0㎡",
    scale: "기존 상가 3층 리모델링",
    program: "디자인 쇼룸 · 스페셜티 카페",
    scope: "공간 인테리어 설계 · 제작 가구 디자인 · 시공 감리",
    materials: "라임워시 플라스터, 혼드 라임스톤, 오크 무늬목, 테라조",
    featured: false,
    coverImage: "/images/projects/euljiro-atelier-interior.jpg",
    gallery: [
      "/images/projects/euljiro-atelier-interior.jpg",
      "/images/projects/hero-main.jpg",
    ],
    summary:
      "오래된 도심 인쇄소 골목 상가 3층에 얇고 질감 있는 라임워시 벽체와 모놀리식 석재 카운터를 배치해, 오후의 빛이 공간의 주인공이 되도록 빚어낸 인테리어 설계안.",
    beforeNote:
      "낮은 텍스 천장과 복잡한 설비 배선, 분할된 작은 실들로 인해 남향 창으로 들어오는 풍부한 자연광이 실내로 전달되지 못하던 오래된 상가 층.",
    afterNote:
      "천장고를 최대한 확보하고 공간의 동선을 하나로 통합했습니다. 과한 장식 대신 촉각적인 회벽 마감과 맞춤형 오크 수납장만을 두어, 시간대별로 변하는 빛의 각도가 공간의 표정을 완성합니다.",
  },
  // 와부체육문화센터 수영장 천장·공조설비 및 부대시설 리모델링 (공사감독 수행)
  {
    slug: "wabu-sports-center-remodeling",
    number: "08",
    title: "와부체육문화센터 리모델링",
    englishTitle: "WABU SPORTS & CULTURE CENTER REMODELING",
    category: "리모델링·재생",
    recordType: "공사감독 수행",
    year: "2026",
    location: "경기도 남양주시 와부읍 월문천로 51",
    area: "연면적 약 4,269㎡ (1층 수영장 및 부대시설)",
    scale: "지하 1층, 지상 3층",
    program: "공공 실내수영장 · 체온유지실(사우나) · 공조·설비 리모델링",
    scope:
      "발주처 공사감독 · 수영장 노후 천장재 전면 교체·공조설비 개선 및 부대시설 보수",
    materials:
      "입체 격자형 흡음·결로방지 수영장 천장재, 공조 덕트·보온 배관, LED 조명, 편백 목재",
    featured: false,
    coverImage: "/images/projects/real/wabu-04-pool-after-1.jpg",
    beforeImage: "/images/projects/real/wabu-03-scaffolding.jpg",
    beforeLabel: "시공 중 · 시스템비계 및 천장 교체",
    afterLabel: "준공 · 수영장 리모델링 완료",
    gallery: [
      "/images/projects/real/wabu-04-pool-after-1.jpg",
      "/images/projects/real/wabu-05-pool-after-2.jpg",
      "/images/projects/real/wabu-06-pool-deck.jpg",
      "/images/projects/real/wabu-07-sauna.jpg",
      "/images/projects/real/wabu-01-ceiling-demo.jpg",
      "/images/projects/real/wabu-02-mep-duct.jpg",
      "/images/projects/real/wabu-03-scaffolding.jpg",
    ],
    galleryItems: [
      {
        src: "/images/projects/real/wabu-01-ceiling-demo.jpg",
        caption: "01. 시스템비계 상부 노후 수영장 천장재 철거 및 공조 덕트 정비",
      },
      {
        src: "/images/projects/real/wabu-02-mep-duct.jpg",
        caption: "02. 천장 상부 공조 덕트·보온 배관 및 전기 설비 배선 개선",
      },
      {
        src: "/images/projects/real/wabu-03-scaffolding.jpg",
        caption: "03. 수영장 수조 전면 시스템비계 설치 및 천장 마감 시공",
      },
      {
        src: "/images/projects/real/wabu-04-pool-after-1.jpg",
        caption: "04. 준공 · 입체 격자형 수영장 천장재 및 조명 교체 완료 전경",
      },
      {
        src: "/images/projects/real/wabu-05-pool-after-2.jpg",
        caption: "05. 준공 · 유아풀·메인풀 정면 뷰 및 수영장 공간 마감 완료",
      },
      {
        src: "/images/projects/real/wabu-06-pool-deck.jpg",
        caption: "06. 준공 · 메인풀 수조 타일·데크 및 배수 트렌치 정비 완료",
      },
      {
        src: "/images/projects/real/wabu-07-sauna.jpg",
        caption: "07. 준공 · 부대시설 체온유지실(사우나) 목재 벤치 및 안전가드 보수",
      },
    ],
    summary:
      "다습한 실내수영장 환경으로 노후화된 와부체육문화센터 수영장의 천장재와 상부 공조설비·덕트를 전면 교체하고, 수조·데크 및 체온유지실(사우나)까지 정비한 공공체육시설 리모델링 공사. 시스템비계 가설부터 철거·공조설비·마감 준공까지 전 과정을 현장 감독했습니다.",
    beforeNote:
      "실내수영장 특유의 고온다습·염소 가스 환경으로 인한 천장 결로 및 부식 위험을 근본적으로 해소해야 했으며, 넓은 수조 상부에 전면 시스템비계를 안전하게 설치하고 상부 공조 덕트·배관·전기 간섭을 정밀하게 조율하는 것이 핵심 과제였습니다.",
    afterNote:
      "노후 천장재 철거 후 상부 공조 덕트 보온과 행거 지지 구조를 전면 보강하고, 내습·결로 저감 성능이 우수한 입체 격자형 천장재와 고효율 조명을 적용했습니다. 체온유지실 목재 벤치·안전가드 보수까지 마무리해 시민들이 안전하고 쾌적하게 이용하는 수영장으로 재탄생시켰습니다.",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
