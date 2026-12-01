import { NextRequest, NextResponse } from "next/server";

const NOTION_API_BASE = "https://api.notion.com/v1";
const NOTION_VERSION = "2022-06-28";

/**
 * 노션에 직접 업로드된 이미지(S3 서명 URL)가 1시간 후 만료되는 문제를 해결하기 위한 프록시 라우트.
 * 요청 시점에 노션 API에서 최신 임시 URL을 조회해 이미지 바이너리를 그대로 스트리밍합니다.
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
    // 1. 노션 페이지 최신 정보 조회 (임시 S3 URL 갱신)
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

    // 2. 실제 이미지 데이터를 받아 클라이언트로 전달 (약 50분간 CDN/브라우저 캐시)
    const imageResponse = await fetch(imageUrl);
    if (!imageResponse.ok || !imageResponse.body) {
      return NextResponse.json(
        { error: "이미지 파일을 가져오는 데 실패했습니다." },
        { status: 502 }
      );
    }

    const contentType =
      imageResponse.headers.get("content-type") ?? "image/jpeg";

    return new NextResponse(imageResponse.body, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=3000, s-maxage=3000",
      },
    });
  } catch (error) {
    console.error("[Notion Image Proxy] 오류:", error);
    return NextResponse.json(
      { error: "이미지 프록시 처리 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
