# Singularity Webpage Prototype

React + Vite로 만든 특이점 테마의 단일 페이지 프로토타입입니다. 미래적 히어로 섹션과 상호작용형 특이점 예측 콘솔을 포함합니다.

## Requirements

- Node.js 24.x 이상 권장
- npm 11.x 이상
- Python 3.x (`python -m pytest` 실행용)

## Getting Started

```bash
npm install
npm run dev
```

기본 개발 서버는 Vite를 사용하며, 일반적으로 `http://localhost:5173` 에서 확인할 수 있습니다.

## Verification

```bash
python -m pytest
npm run build
```

- `python -m pytest`: 저장소 구조와 핵심 문서/컴포넌트 연결 상태를 확인합니다.
- `npm run build`: 프로덕션 번들이 정상 생성되는지 확인합니다.

## Project Structure

```text
src/
  App.jsx
  App.css
  index.css
  components/
    Hero.jsx
    Hero.css
    Prediction.jsx
    Prediction.css
test_structure.py
```

## Notes For Maintainers

- `src/components/Hero.jsx` 와 `src/components/Hero.css` 는 첫 화면의 브랜딩과 배경 연출을 담당합니다.
- `src/components/Prediction.jsx` 는 예측 모델 전환과 카운트다운 계산 로직을 포함합니다.
- `src/App.jsx` 는 페이지 섹션 조립과 문구 구성을 담당합니다.
- 테스트는 경량 구조 검증 위주입니다. UI 회귀를 더 강하게 막으려면 브라우저 기반 스모크 테스트를 추가해야 합니다.

## Current Limitations

- 예측 데이터는 고정된 정적 시나리오이며 외부 API와 연결되지 않습니다.
- 시각 회귀 테스트나 브라우저 E2E 테스트는 포함되어 있지 않습니다.
