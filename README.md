# 허재원 연구 현황

자율주행 연구(Alpamayo 폐루프 주행, Reality View 화면 생성, 장애물 회피, 차량 제어, 드론 강화학습)를 주제별 페이지와 날짜별 기록으로 정리한 대시보드입니다.

- 대시보드: https://hhjae1.github.io/research-dashboard/
- 보고서 원문: https://github.com/hhjae1/Genesis_AI-REPORT

## 고치는 법

1. `data.js` 의 `RECORDS` 맨 위에 기록 한 줄을 더하고 `UPDATED`, `NOW` 를 고칩니다.
2. `node tools/prerender.mjs` 로 기록과 연표를 `index.html` 에 다시 써 넣습니다(스크립트를 돌리지 않는 도구도 읽을 수 있게).
3. 커밋하고 푸시하면 GitHub Pages 가 다시 게시합니다.

## 자료 출처

- Reality View와 샌프란시스코 장면: NVIDIA PhysicalAI-Autonomous-Vehicles 데이터로 렌더링한 영상
- STORM: NVIDIA 비상업 연구 라이선스
- 차량 3D 모델: Sketchfab (BlackSnow02 CC BY, BHP3D CC BY, ddiaz-design CC BY-NC-SA, wintrez)