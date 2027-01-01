# TDA — tda-art.org

서울의 미디어 아트 콜렉티브 TDA의 웹사이트입니다. 오실로스코프 화면처럼 빔이 글자를 그리는 한 페이지 사이트이고, 지금은 2027 새해 인사와 2026 오픈콜 결과(두 명 최종 합격)를 보여줍니다.

## 구성

- React 19 + TypeScript + Vite + Tailwind CSS
- `src/components/` 화면 섹션
  - `Hero` 첫 화면(로고, 2026→2027, 불꽃)
  - `Ticker` 흐르는 소식 띠
  - `Result` 01 오픈콜 결과
  - `Return` 02 다음 작업 예고, 연락처, 푸터
  - `Hud` 화면 테두리 정보(채널, 서울 시각), `Crosshair` 마우스 십자선
  - `Beam` 빔 글자, `Lissajous` 리사주 도형, `Sparks` 불꽃, `Rollover` 연도 숫자
- `src/lib/beamFont.ts` 빔 글자용 한 획 폰트, `src/lib/logo.ts` TDA 로고 좌표
- `public/` 파비콘, 공유 이미지(`og_newyear.png`), 도메인 설정(`CNAME`)
- `brand/` 로고·인장 SVG, PNG

## 작업

```bash
npm install
npm run dev      # 로컬에서 보기
npm run build    # 타입 검사 + 빌드 (dist/)
npm run lint
```

## 배포

GitHub Pages(gh-pages 브랜치)로 tda-art.org에 올라갑니다. main에 병합만 해서는 사이트가 바뀌지 않고, 아래 명령을 실행해야 반영됩니다.

```bash
npm run deploy   # 빌드 후 dist/를 gh-pages 브랜치에 올림
```
