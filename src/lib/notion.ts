import {
  projects as fallbackProjects,
  type Project,
  type ProjectCategory,
  type ProjectRecordType,
} from "@/data/projects";
import {
  fetchGooglePhotosAlbumImages,
  isGooglePhotosShareUrl,
} from "@/lib/google-photos";

/**
 * Notion REST API 설정 상수
 */
const NOTION_API_BASE = "https://api.notion.com/v1";
const NOTION_VERSION = "2022-06-28";

/**
 * 허용된 프로젝트 카테고리 및 수행 구분 값
 */
const VALID_CATEGORIES: ProjectCategory[] = [
  "리모델링·재생",
  "공공·문화",
  "근린생활시설",
  "인테리어",
];

const VALID_RECORD_TYPES: ProjectRecordType[] = ["공사감독 수행", "설계 제안"];

/**
 * Notion 페이지 속성(Property)에서 일반 문자열을 추출하는 헬퍼 함수
 */
function extractText(prop: Record<string, unknown> | undefined): string {
  if (!prop || typeof prop !== "object") return "";

  const type = prop.type as string | undefined;

  if (type === "title" && Array.isArray(prop.title)) {
    return prop.title
      .map((item: { plain_text?: string }) => item.plain_text ?? "")
      .join("")
      .trim();
  }

  if (type === "rich_text" && Array.isArray(prop.rich_text)) {
    return prop.rich_text
      .map((item: { plain_text?: string }) => item.plain_text ?? "")
      .join("")
      .trim();
  }

  if (type === "number" && typeof prop.number === "number") {
    return String(prop.number);
  }

  if (type === "select" && prop.select && typeof prop.select === "object") {
    return ((prop.select as { name?: string }).name ?? "").trim();
  }

  return "";
}

/**
 * Notion 체크박스 속성에서 불리언 값을 추출하는 헬퍼 함수
 */
function extractCheckbox(
  prop: Record<string, unknown> | undefined,
  defaultValue = false
): boolean {
  if (!prop || prop.type !== "checkbox") return defaultValue;
  return Boolean(prop.checkbox);
}

/**
 * Notion URL 또는 텍스트 속성에서 링크 문자열을 추출하는 헬퍼 함수
 */
function extractUrl(prop: Record<string, unknown> | undefined): string {
  if (!prop || typeof prop !== "object") return "";
  if (prop.type === "url") {
    return typeof prop.url === "string" ? prop.url.trim() : "";
  }
  return extractText(prop);
}

/**
 * Notion Files & Media 속성 안에 임베드된 구글 포토 공유 링크들을 추출하는 헬퍼 함수
 */
function extractGooglePhotosLinksFromFiles(
  prop: Record<string, unknown> | undefined
): string[] {
  if (!prop || prop.type !== "files" || !Array.isArray(prop.files)) {
    return [];
  }

  return prop.files
    .map((fileItem: Record<string, unknown>) => {
      if (fileItem.type === "external") {
        const external = fileItem.external as { url?: string } | undefined;
        const url = external?.url?.trim() ?? "";
        return isGooglePhotosShareUrl(url) ? url : "";
      }
      return "";
    })
    .filter(Boolean);
}

/**
 * Notion Files & Media 속성에서 이미지 URL 목록을 추출하는 헬퍼 함수
 * - 노션 직접 업로드 파일(file)의 S3 서명 URL 만료 방지 및 일반 외부 이미지(external)를
 *   모두 /api/notion-image 프록시 경로로 변환합니다.
 * - 구글 포토 공유 링크는 별도 앨범 추출기로 처리하므로 여기서는 제외합니다.
 */
function extractImages(
  prop: Record<string, unknown> | undefined,
  pageId: string,
  propName: string
): string[] {
  if (!prop || prop.type !== "files" || !Array.isArray(prop.files)) {
    return [];
  }

  return prop.files
    .map((fileItem: Record<string, unknown>, index: number) => {
      if (fileItem.type === "external") {
        const external = fileItem.external as { url?: string } | undefined;
        const url = external?.url?.trim() ?? "";
        if (isGooglePhotosShareUrl(url)) {
          return "";
        }
        return `/api/notion-image?pageId=${encodeURIComponent(
          pageId
        )}&prop=${encodeURIComponent(propName)}&index=${index}`;
      }
      if (fileItem.type === "file") {
        return `/api/notion-image?pageId=${encodeURIComponent(
          pageId
        )}&prop=${encodeURIComponent(propName)}&index=${index}`;
      }
      return "";
    })
    .filter(Boolean);
}

/**
 * "1-21, 31-34" 또는 "1, 5, 9" 형태의 1-based 순번/구간 문자열을 0-based 인덱스 Set으로 파싱합니다.
 */
function parseIndexRanges(rangeText: string, maxLength: number): Set<number> {
  const result = new Set<number>();
  if (!rangeText.trim() || maxLength <= 0) return result;

  const tokens = rangeText
    .split(/[,;\n]+/)
    .map((t) => t.trim())
    .filter(Boolean);

  for (const token of tokens) {
    const rangeMatch = token.match(/^(\d+)\s*[-~]\s*(\d+)$/);
    if (rangeMatch) {
      const start = Math.max(1, Number(rangeMatch[1]));
      const end = Math.min(maxLength, Number(rangeMatch[2]));
      for (let i = start; i <= end; i += 1) {
        result.add(i - 1);
      }
      continue;
    }

    const single = Number(token);
    if (Number.isInteger(single) && single >= 1 && single <= maxLength) {
      result.add(single - 1);
    }
  }

  return result;
}

/**
 * 여러 가능한 속성 이름 중 존재하는 첫 번째 속성을 반환하는 헬퍼 함수
 */
function pickProp(
  properties: Record<string, Record<string, unknown>>,
  names: string[]
): { name: string; prop: Record<string, unknown> } | undefined {
  for (const name of names) {
    if (properties[name]) {
      return { name, prop: properties[name] };
    }
  }
  return undefined;
}

/**
 * Notion 페이지 객체 1건을 웹사이트의 Project 타입으로 비동기 변환
 * (구글 포토 공유 앨범 링크가 연결된 경우 앨범 내 모든 이미지를 함께 조회합니다)
 */
async function mapNotionPageToProject(
  page: Record<string, unknown>,
  index: number
): Promise<Project | null> {
  const pageId = String(page.id ?? "");
  const properties = (page.properties ?? {}) as Record<
    string,
    Record<string, unknown>
  >;

  // '공개' 체크박스가 있고 false인 경우 웹사이트에 노출하지 않음
  const publishedEntry = pickProp(properties, ["공개", "published", "Published"]);
  if (publishedEntry && !extractCheckbox(publishedEntry.prop, true)) {
    return null;
  }

  const title = extractText(pickProp(properties, ["제목", "이름", "title", "Name"])?.prop);
  if (!title) return null;

  const rawSlug = extractText(pickProp(properties, ["슬러그", "slug", "Slug"])?.prop);
  const slug = rawSlug || pageId.replace(/-/g, "");

  const number =
    extractText(pickProp(properties, ["번호", "number", "No"])?.prop) ||
    String(index + 1).padStart(2, "0");

  const rawCategory = extractText(
    pickProp(properties, ["카테고리", "category", "Category"])?.prop
  );
  const category: ProjectCategory = VALID_CATEGORIES.includes(
    rawCategory as ProjectCategory
  )
    ? (rawCategory as ProjectCategory)
    : "공공·문화";

  const rawRecordType = extractText(
    pickProp(properties, ["구분", "수행구분", "recordType"])?.prop
  );
  const recordType: ProjectRecordType = VALID_RECORD_TYPES.includes(
    rawRecordType as ProjectRecordType
  )
    ? (rawRecordType as ProjectRecordType)
    : "공사감독 수행";

  const coverEntry = pickProp(properties, ["대표이미지", "coverImage", "커버"]);
  const coverImages = coverEntry
    ? extractImages(coverEntry.prop, pageId, coverEntry.name)
    : [];

  const galleryEntry = pickProp(properties, ["갤러리", "gallery", "이미지"]);
  const galleryImages = galleryEntry
    ? extractImages(galleryEntry.prop, pageId, galleryEntry.name)
    : [];

  const beforeEntry = pickProp(properties, ["비포이미지", "beforeImage"]);
  const beforeImages = beforeEntry
    ? extractImages(beforeEntry.prop, pageId, beforeEntry.name)
    : [];

  // 구글포토앨범 / 비포앨범 URL 속성 및 Files 칸에 링크로 붙여넣은 구글 포토 주소 수집
  const albumPropUrl = extractUrl(
    pickProp(properties, [
      "구글포토앨범",
      "포토앨범",
      "앨범링크",
      "googlePhotosAlbum",
    ])?.prop
  );
  const beforeAlbumPropUrl = extractUrl(
    pickProp(properties, [
      "비포앨범",
      "비포구글포토앨범",
      "beforeAlbum",
    ])?.prop
  );
  const coverGoogleLinks = coverEntry
    ? extractGooglePhotosLinksFromFiles(coverEntry.prop)
    : [];
  const galleryEmbeddedGoogleLinks = galleryEntry
    ? extractGooglePhotosLinksFromFiles(galleryEntry.prop)
    : [];
  const beforeEmbeddedGoogleLinks = beforeEntry
    ? extractGooglePhotosLinksFromFiles(beforeEntry.prop)
    : [];

  const galleryGoogleLinks = Array.from(
    new Set(
      [albumPropUrl, ...galleryEmbeddedGoogleLinks].filter((url) =>
        isGooglePhotosShareUrl(url)
      )
    )
  );
  const beforeGoogleLinks = Array.from(
    new Set(
      [beforeAlbumPropUrl, ...beforeEmbeddedGoogleLinks].filter((url) =>
        isGooglePhotosShareUrl(url)
      )
    )
  );

  // 구글 포토 공유 앨범에서 고해상도 이미지 목록을 병렬로 추출
  const [coverAlbumLists, galleryAlbumLists, beforeAlbumLists] =
    await Promise.all([
      Promise.all(
        coverGoogleLinks.map((url) => fetchGooglePhotosAlbumImages(url))
      ),
      Promise.all(
        galleryGoogleLinks.map((url) => fetchGooglePhotosAlbumImages(url))
      ),
      Promise.all(
        beforeGoogleLinks.map((url) => fetchGooglePhotosAlbumImages(url))
      ),
    ]);

  const coverAlbumImages = coverAlbumLists.flat();
  const albumImages = galleryAlbumLists.flat();
  const beforeAlbumImages = beforeAlbumLists.flat();

  // 노션에 아직 사진을 올리지 않은 기존 프로젝트는 로컬 정적 이미지를 그대로 유지
  const localMatch = fallbackProjects.find((p) => p.slug === slug);

  // 전체 갤러리 풀에서 '비포순번'이 지정된 경우 BEFORE와 AFTER(완공) 이미지를 분리
  const rawGalleryPool = Array.from(
    new Set([
      ...galleryImages,
      ...albumImages,
      ...(coverAlbumImages.length > 1 ? coverAlbumImages : []),
    ])
  );
  const beforeRangeText = extractText(
    pickProp(properties, ["비포순번", "비포구간", "beforeIndices"])?.prop
  );
  const beforeIndexSet = parseIndexRanges(
    beforeRangeText,
    rawGalleryPool.length
  );

  const splitBeforeImages: string[] = [];
  const afterGalleryPool: string[] = [];
  rawGalleryPool.forEach((imgUrl, idx) => {
    if (beforeIndexSet.has(idx)) {
      splitBeforeImages.push(imgUrl);
    } else {
      afterGalleryPool.push(imgUrl);
    }
  });

  const beforeGallery = Array.from(
    new Set([...beforeImages, ...beforeAlbumImages, ...splitBeforeImages])
  );

  // 노션에 '대표이미지순번'(1부터 시작)이 지정되어 있으면 완공(AFTER) 갤러리의 해당 순번 사진을 대표이미지로 사용
  const coverIndexRaw = Number(
    extractText(
      pickProp(properties, ["대표이미지순번", "대표순번", "coverIndex"])?.prop
    )
  );
  const preferredGalleryCover =
    Number.isInteger(coverIndexRaw) && coverIndexRaw >= 1
      ? afterGalleryPool[coverIndexRaw - 1]
      : undefined;

  const coverImage =
    coverImages[0] ??
    preferredGalleryCover ??
    afterGalleryPool[0] ??
    coverAlbumImages[0] ??
    localMatch?.coverImage ??
    "/images/projects/hero-main.jpg";

  const beforeImage =
    beforeImages[0] ??
    beforeAlbumImages[0] ??
    splitBeforeImages[0] ??
    localMatch?.beforeImage;

  const gallery =
    afterGalleryPool.length > 0
      ? afterGalleryPool
      : coverImages.length > 0 || coverAlbumImages.length > 0
        ? [coverImage]
        : localMatch?.gallery ?? [coverImage];

  return {
    slug,
    number,
    title,
    englishTitle:
      extractText(pickProp(properties, ["영문제목", "englishTitle"])?.prop) ||
      title,
    category,
    recordType,
    year: extractText(pickProp(properties, ["연도", "준공연도", "year"])?.prop) || "-",
    location: extractText(pickProp(properties, ["위치", "location"])?.prop) || "-",
    area: extractText(pickProp(properties, ["면적", "area"])?.prop) || "-",
    scale: extractText(pickProp(properties, ["규모", "scale"])?.prop) || "-",
    program: extractText(pickProp(properties, ["주용도", "program"])?.prop) || "-",
    scope: extractText(pickProp(properties, ["수행범위", "scope"])?.prop) || "-",
    materials:
      extractText(pickProp(properties, ["주요재료", "materials"])?.prop) || "-",
    featured: extractCheckbox(
      pickProp(properties, ["대표노출", "featured"])?.prop,
      false
    ),
    coverImage,
    beforeImage,
    beforeLabel:
      localMatch?.beforeLabel ??
      (beforeImage ? "BEFORE · 시공 전 / 공사 중" : undefined),
    afterLabel:
      localMatch?.afterLabel ?? (beforeImage ? "AFTER · 준공 완료" : undefined),
    beforeGallery: beforeGallery.length > 0 ? beforeGallery : undefined,
    gallery,
    galleryItems:
      rawGalleryPool.length > 0 ? undefined : localMatch?.galleryItems,
    summary: extractText(pickProp(properties, ["요약", "summary"])?.prop) || "",
    beforeNote:
      extractText(pickProp(properties, ["과제", "현장과제", "beforeNote"])?.prop) ||
      "",
    afterNote:
      extractText(pickProp(properties, ["해결", "완료내용", "afterNote"])?.prop) ||
      "",
  };
}

/**
 * 전체 프로젝트 목록을 반환합니다.
 * - NOTION_TOKEN 및 NOTION_DATABASE_ID 환경변수가 설정되어 있으면 노션 데이터베이스에서 조회 (5분 주기 재검증)
 * - 환경변수가 없거나 API 호출 실패 시 기존 로컬 데이터(src/data/projects.ts)로 안전하게 fallback
 */
export async function getProjects(): Promise<Project[]> {
  const token = process.env.NOTION_TOKEN;
  const databaseId = process.env.NOTION_DATABASE_ID;

  if (!token || !databaseId) {
    return fallbackProjects;
  }

  try {
    const response = await fetch(
      `${NOTION_API_BASE}/databases/${databaseId}/query`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Notion-Version": NOTION_VERSION,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sorts: [{ property: "번호", direction: "ascending" }],
        }),
        next: { revalidate: 300 },
      }
    );

    if (!response.ok) {
      console.error(
        `[Notion] 데이터베이스 조회 실패 (${response.status}): 로컬 데이터를 사용합니다.`
      );
      return fallbackProjects;
    }

    const data = (await response.json()) as {
      results?: Record<string, unknown>[];
    };
    const results = data.results ?? [];

    const resolved = await Promise.all(
      results.map((page, idx) => mapNotionPageToProject(page, idx))
    );
    const mapped = resolved.filter((item): item is Project => item !== null);

    // 노션 DB가 비어 있으면 기존 데이터 유지
    return mapped.length > 0 ? mapped : fallbackProjects;
  } catch (error) {
    console.error("[Notion] 연동 중 오류가 발생하여 로컬 데이터를 사용합니다:", error);
    return fallbackProjects;
  }
}

/**
 * 슬러그(slug)로 단일 프로젝트를 조회합니다.
 */
export async function getProjectBySlugFromNotion(
  slug: string
): Promise<Project | undefined> {
  const list = await getProjects();
  return list.find((project) => project.slug === slug);
}
