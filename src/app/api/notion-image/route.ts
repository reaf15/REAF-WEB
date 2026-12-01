import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";

const NOTION_API_BASE = "https://api.notion.com/v1";
const NOTION_VERSION = "2022-06-28";

/**
 * 외부 이미지나 공유 링크를 불러오지 못했을 때 Next.js <Image> 엑박을 막기 위한 기본 폴백 이미지를 반환합니다.
 */
async function serveFallbackImage() {
  try {
    const fallbackPath = path.join(
      process.cwd(),
      "public",
      "images",
      "projects",
      "hero-main.jpg"
    );
    const buffer = await readFile(fallbackPath);
    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": "image/jpeg",
        "Cache-Control": "public, max-age=300",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "기본 이미지를 불러올 수 없습니다." },
      { status: 500 }
    );
  }
}

/**
 * 구글 포토 등 공유 웹페이지 HTML에서 og:image 메타 태그의 실제 이미지 URL을 추출합니다.
 */
function extractOgImageUrl(html: string): string | null {
  const match =
    html.match(
      /<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i
    ) ??
    html.match(
      /<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i
    );

  if (!match?.[1]) return null;
  return match[1].replaceAll("&amp;", "&");
}

/**
 * 노션 이미지 프록시 라우트
 * - 노션 직접 업로드 파일(S3 서명 URL)의 1시간 만료 문제를 방지합니다.
 * - 구글 포토 공유 링크(text/html)가 들어온 경우 og:image를 추출해 실제 이미지로 제공합니다.
 */
export async function GET(request: NextRequest) {
  const token = process.env.NOTION_TOKEN;
  if (!token) {
    return NextResponse.json(
      { error: "NOTION_TOKEN이 설정되지 않았습니다." },
      { status: 500 }
    );
  }

  const { searchParams } = request.nextUrl;
  const pageId = searchParams.get("pageId");
  const propName = searchParams.get("prop");
  const index = Number(searchParams.get("index") ?? "0");

  if (!pageId || !propName || Number.isNaN(index) || index < 0) {
    return NextResponse.json(
      { error: "잘못된 이미지 요청 파라미터입니다." },
      { status: 400 }
    );
  }

  try {
    // 1. 노션 페이지 최신 정보 조회 (임시 S3 URL 또는 외부 링크 확인)
    const pageResponse = await fetch(`${NOTION_API_BASE}/pages/${pageId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Notion-Version": NOTION_VERSION,
      },
      cache: "no-store",
    });

    if (!pageResponse.ok) {
      return NextResponse.json(
        { error: "노션 페이지를 불러올 수 없습니다." },
        { status: pageResponse.status }
      );
    }

    const pageData = (await pageResponse.json()) as {
      properties?: Record<
        string,
        {
          type?: string;
          files?: Array<{
            type?: string;
            file?: { url?: string };
            external?: { url?: string };
          }>;
        }
      >;
    };

    const targetProp = pageData.properties?.[propName];
    const fileItem = targetProp?.files?.[index];
    const imageUrl =
      fileItem?.type === "file"
        ? fileItem.file?.url
        : fileItem?.external?.url;

    if (!imageUrl) {
      return NextResponse.json(
        { error: "해당 위치에 이미지가 없습니다." },
        { status: 404 }
      );
    }

    // 2. 대상 URL 요청 (직접 이미지 또는 HTML 공유 페이지 판별)
    const fetchHeaders = { "User-Agent": "Mozilla/5.0 (compatible; REAFBot/1.0)" };
    let imageResponse = await fetch(imageUrl, { headers: fetchHeaders });
    let contentType = imageResponse.headers.get("content-type") ?? "";

    // 구글 포토 등 HTML 웹페이지가 응답된 경우 og:image 실제 사진 주소를 추출해 재요청
    if (imageResponse.ok && contentType.includes("text/html")) {
      const html = await imageResponse.text();
      const ogImageUrl = extractOgImageUrl(html);
      if (ogImageUrl) {
        imageResponse = await fetch(ogImageUrl, { headers: fetchHeaders });
        contentType = imageResponse.headers.get("content-type") ?? "";
      }
    }

    if (
      !imageResponse.ok ||
      !imageResponse.body ||
      !contentType.startsWith("image/")
    ) {
      return serveFallbackImage();
    }

    return new NextResponse(imageResponse.body, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=3000, s-maxage=3000",
      },
    });
  } catch (error) {
    console.error("[Notion Image Proxy] 오류:", error);
    return serveFallbackImage();
  }
}
