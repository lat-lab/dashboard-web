# 전북TP RE100 중계거래 통합관제 · web

서수·서흥농공단지의 태양광 발전(공급)과 서수농공단지 RE100 수용가(수요)를 한 장으로 보여 주는 대시보드 화면.
React 18, webpack, Highcharts. 1분마다 다시 조회한다.

값은 [dashboard-api](https://github.com/lat-lab/dashboard-api) 저장소의 api 가 내려 준다. 값의 뜻과 계산 규칙은 그쪽 README 에 있다.
화면설계서: `RE100_통합관제_화면설계_20261203(수정).pptx`

## 실행

api 를 먼저 띄운 뒤 실행한다.

```bash
sh run.sh              # http://localhost:8090
```

```bash
sh run.sh stop        # 멈추기
sh run.sh status      # 상태 보기
sh run.sh logs        # 로그 보기
```

- `run.sh` 는 도커 네트워크 `tp-dashboard` 안에서 뜨고, `/api` 요청을 같은 네트워크의 `tp-api:8002` 로 넘긴다.
- 포트나 api 주소를 바꾸려면 `.env.example` 을 `.env` 로 복사해 `WEB_PORT`, `API_UPSTREAM` 을 고친다.

개발할 때는 webpack 개발 서버로 띄운다(Node 20 이상). `/api` 요청은 `localhost:8002` 로 넘어간다.

```bash
npm install && npm start   # http://localhost:8010
```

## 폴더

| 위치 | 내용 |
|---|---|
| `src/pages/Dashboard/` | 화면. 공급 패널, 수급 밸런스, 금일 수급 추이, 에너지량 표, 수용가 목록 |
| `src/services/`, `src/helpers/` | api 호출 |
| `nginx.conf` | 운영 nginx 설정. 컨테이너가 뜰 때 `${API_UPSTREAM}` 자리에 환경변수 값이 들어간다 |

## 접근 제한

화면에는 로그인이 없다. 주소를 아는 사람은 누구나 공장 이름과 전력 사용량을 볼 수 있으므로,
사내망·VPN 안에서만 열거나 앞단(방화벽, 프록시)에서 접근을 제한한다. web 포트를 인터넷에 그대로 열지 않는다.
