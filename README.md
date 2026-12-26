# 낭만도매 AX 포털 (2027 전국도매영업담당)

배포 주소: https://uplusdm.github.io/nangman/

## 폴더 구성
- `index.html` — 1페이지(통합 로그인) + 2페이지(데스크탑 관제 버전 & 모바일 앱 전용 버전 듀얼 허브)
- `biz.html` — 낭만도매 BIZ (소규모 법인·소상공인 상권 레이더 & 마케터 1클릭 지원 요청)
- `kids.html` — 낭만도매 KIDS (2027 예비소집일 D-Day, 제휴영업 맵, 네이버 검색 경쟁력 & AI 소식 생성)
- `js/common.js` — 공통 모듈 (SSO 로그인, 권한 제어, 데이터 저장, 카카오맵 로더)
- `css/theme.css` — 로열 블루 & 딥 오션 네이비 통합 디자인 시스템
- `manifest.json` — 모바일 홈 화면 설치용 PWA 설정

## 내일 카카오맵 API 1분 연결 방법
1. 카카오 디벨로퍼스에서 앱 생성 후 플랫폼(Web) 도메인에 `https://uplusdm.github.io` 등록
2. 발급받은 JavaScript 키를 `js/common.js` 상단의 `KAKAO_JS_KEY: ''` 안에 입력 후 커밋
3. 입력 즉시 `biz.html`과 `kids.html`의 레이더 화면이 실제 카카오맵으로 자동 전환됩니다.
