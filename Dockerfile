FROM node:20 AS build

# 작업 폴더를 만들고 패키지 설치 (package-lock.json 기준으로 같은 버전을 설치한다)
WORKDIR /usr/src/app
COPY package.json package-lock.json .npmrc ./
RUN npm ci

# 소스를 작업폴더로 복사하고 빌드
COPY . .
RUN npm run build

FROM nginx:alpine

ENV TZ=Asia/Seoul

# 빌드 결과물을 /app/build 로 복사
WORKDIR /app
COPY --from=build /usr/src/app/build ./build

# /api 요청을 넘길 api 주소. 실행할 때 환경변수로 바꿀 수 있다
ENV API_UPSTREAM=http://tp-api:8002
# nginx.conf 에서 이 변수만 값으로 바꾼다 ($host 같은 nginx 변수는 그대로 둔다)
ENV NGINX_ENVSUBST_FILTER=API_UPSTREAM

# nginx 의 default.conf 를 지우고 프로젝트의 nginx.conf 를 템플릿으로 넣는다
# (nginx 이미지가 뜰 때 templates 의 파일을 conf.d/default.conf 로 만들어 준다)
RUN rm /etc/nginx/conf.d/default.conf
COPY ./nginx.conf /etc/nginx/templates/default.conf.template

EXPOSE 80

# container 실행 시 자동으로 실행할 command. nginx 시작함
CMD ["nginx", "-g", "daemon off;"]
