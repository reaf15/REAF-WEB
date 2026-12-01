/**
 * 구글 포토(Google Photos) 공유 링크 / 앨범 URL에서 고해상도 이미지 URL 목록을 추출하는 유틸리티
 */

/**
 * 입력된 문자열이 구글 포토 공유 링크(단일 사진 또는 공유 앨범)인지 판별합니다.
 */
export function isGooglePhotosShareUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed.startsWith("https://")) return false;
  return (
    trimmed.includes("photos.app.goo.gl/") ||
    trimmed.includes("photos.google.com/share/")
  );
}

/**
 * 구글 포토 공유 페이지 HTML을 가져와 앨범에 포함된 모든 사진의 고화질(=w1600) URL 배열을 추출합니다.
 * - Next.js fetch 캐시(revalidate: 300초)를 사용해 과도한 요청을 방지합니다.
 * - 추출 실패 시 빈 배열을 반환하여 페이지 렌더링이 중단되지 않도록 합니다.
 */
export async function fetchGooglePhotosAlbumImages(
  shareUrl: string,
  maxCount = 40
): Promise<string[]> {
  const targetUrl = shareUrl.trim();
  if (!isGooglePhotosShareUrl(targetUrl)) {
    return [];
  }

  try {
    const response = await fetch(targetUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; REAFBot/1.0)",
      },
      redirect: "follow",
      next: { revalidate: 300 },
    });

    if (!response.ok) {
      console.error(
        `[Google Photos] 공유 링크 응답 오류 (${response.status}): ${targetUrl}`
      );
      return [];
    }

    const html = await response.text();

    // AF_initDataCallback 이후 스크립트 데이터 구간을 우선 파싱하여 앨범의 원래 사진 순서를 보존
    const scriptStart = html.indexOf("AF_initDataCallback");
    const targetHtml = scriptStart >= 0 ? html.slice(scriptStart) : html;

    const pwRegex = /https:\/\/lh3\.googleusercontent\.com\/pw\/[A-Za-z0-9_-]+/g;
    let matches = targetHtml.match(pwRegex) ?? [];

    // 스크립트 구간에서 찾지 못한 경우 전체 HTML에서 재탐색
    if (matches.length === 0 && scriptStart >= 0) {
      matches = html.match(pwRegex) ?? [];
    }

    // 최신 /pw/ 경로가 없을 경우 구형 lh3 이미지 경로 포맷으로 보조 탐색
    if (matches.length === 0) {
      const legacyRegex =
        /https:\/\/lh3\.googleusercontent\.com\/(?!a\/|a-\/)[A-Za-z0-9_-]{40,}/g;
      matches = targetHtml.match(legacyRegex) ?? html.match(legacyRegex) ?? [];
    }

    // 중복 제거 및 최대 개수 제한 후 원본 비율을 유지하는 고화질(=w1600) 파라미터 부여
    return Array.from(new Set(matches))
      .slice(0, maxCount)
      .map((baseUrl) => `${baseUrl}=w1600`);
  } catch (error) {
    console.error("[Google Photos] 이미지 목록 추출 중 오류:", error);
    return [];
  }
}
