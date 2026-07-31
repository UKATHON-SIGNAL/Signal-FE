# Signal-FE

## 실행 방법

1. `.env.example`을 참고해 `.env` 파일을 만듭니다.
2. 의존성을 설치합니다.
3. 개발 서버를 실행합니다.

```bash
npm install
npm run dev
```

## 백엔드 API 연결 준비

- 기본 서버 주소: `https://signal-be-production-10a9.up.railway.app`
- 환경변수 키: `VITE_API_BASE_URL`, `VITE_API_TIMEOUT_MS`
- 공통 API 클라이언트: `src/api/httpClient.js`
- 정보카드 API 모듈: `src/api/infoPostApi.js`

엔드포인트 경로가 백엔드 명세와 다르면 `src/api/infoPostApi.js`의 `INFO_POST_ENDPOINTS`만 수정하면 됩니다.
