#!/usr/bin/env python3
"""
public/og.png (1200×630) OG 이미지를 만든다.
사용법: python3 scripts/make-og.py [한글폰트.ttf] [배경사진]
기본 배경 사진은 public/images/blog/winter-prep-cover.jpg 를 쓴다.
"""
import sys
from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
FONT_PATH = sys.argv[1] if len(sys.argv) > 1 else '/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf'
PHOTO_PATH = sys.argv[2] if len(sys.argv) > 2 else 'public/images/blog/winter-prep-cover.jpg'
OUT_PATH = 'public/og.png'

CREAM = '#fdfcf8'
SAGE_100 = '#e8f0e4'
SAGE_200 = '#d3e2cb'
SAGE_600 = '#517847'
SAGE_700 = '#3f5f38'
SAGE_800 = '#344c2f'
INK_900 = '#2a302b'
INK_700 = '#4a524b'
INK_500 = '#6b746c'


def font(size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(FONT_PATH, size)


def text(draw: ImageDraw.ImageDraw, xy, value: str, size: int, color: str, bold: bool = False):
    f = font(size)
    if bold:
        draw.text(xy, value, font=f, fill=color, stroke_width=1, stroke_fill=color)
    else:
        draw.text(xy, value, font=f, fill=color)


def main():
    img = Image.new('RGB', (W, H), CREAM)
    draw = ImageDraw.Draw(img)

    # 오른쪽: 배경 사진 (420×630 세로 크롭)
    photo_w = 420
    photo = Image.open(PHOTO_PATH).convert('RGB')
    ratio = photo_w / photo.height
    crop_w = int(photo.height * ratio)
    left = (photo.width - crop_w) // 2
    photo = photo.crop((left, 0, left + crop_w, photo.height)).resize((photo_w, H), Image.LANCZOS)
    img.paste(photo, (W - photo_w, 0))

    # 사진과 글 영역 사이 세이지 구분선
    draw.rectangle([W - photo_w - 10, 0, W - photo_w, H], fill=SAGE_600)

    # 왼쪽 위 태그 pill
    pill_text = '동래구 온천동 · 온천초등학교 바로 옆'
    pill_font = font(23)
    pill_box = draw.textbbox((0, 0), pill_text, font=pill_font)
    pill_w = min(680, pill_box[2] + 44)
    draw.rounded_rectangle([64, 62, 64 + pill_w, 110], radius=16, fill=SAGE_100)
    text(draw, (86, 72), pill_text, 23, SAGE_800)

    # 기관명
    text(draw, (64, 136), '말자람터', 78, INK_900, bold=True)
    text(draw, (64, 228), '언어심리연구소', 52, SAGE_700, bold=True)

    # 한 줄 소개
    text(draw, (64, 306), '영유아~청소년 1:1 언어·심리·놀이 중재', 29, INK_900)

    # 구분선
    draw.rectangle([64, 360, 706, 362], fill=SAGE_200)

    # 신뢰 포인트
    text(draw, (64, 382), '15년 이상 경력 언어재활사', 23, INK_700)
    text(draw, (64, 416), '2026 로컬어워즈 동래구 우수 언어심리센터', 23, INK_700)

    # 상담 전화
    text(draw, (64, 464), '상담 051-791-0512', 30, SAGE_700, bold=True)

    # 운영시간
    text(draw, (64, 520), '월~금 09:00~19:00 · 토 09:00~17:00', 20, INK_500)
    text(draw, (64, 548), '일요일 정기휴무 · 온천초 바로 옆 · 명륜역 5번 출구 도보 약 629m', 20, INK_500)
    text(draw, (64, 586), '일부 이미지는 AI 연출 이미지입니다.', 15, INK_500)

    img.save(OUT_PATH, 'PNG', optimize=True)
    print('saved', OUT_PATH, img.size)


if __name__ == '__main__':
    main()
