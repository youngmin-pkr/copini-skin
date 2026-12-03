# COPINI 코스메틱 쇼핑몰 스킨 (연습용 작업 저장소)

## 폴더
- `03-COPINI-skin/` : **현재 작업본** (레퍼런스 캡처 반영). `index.html`을 열면 됩니다.
- `02-COPINI-skin/` : 이전 버전
- `01-COPINI/` : 이미지 원본
- `tools/` : 페이지 생성 스크립트 (Node.js 필요)

## 이어서 작업하기
- HTML을 직접 고치거나, 스크립트를 고쳐 다시 생성합니다. **다시 생성하면 HTML을 직접 고친 내용은 덮어써집니다.**
- 03 생성: `node tools/build3.js`
- `tools/patch3.js`는 `build.js`에서 `build3.js`를 새로 만듭니다. `build3.js`를 직접 고친 뒤에는 실행하지 마세요.
- 미리보기: `node tools/serve.js` 후 http://localhost:5178

## 지금까지 요청·결정 사항
- 카페24용 디자인 마크업. 구매·결제·로그인 기능은 만들지 않음
- 순수 HTML + 각 파일 `<style>` 인라인, 색·간격 등은 `:root` 변수, radius 8px, 콘텐츠 최대 1500px
- 레퍼런스: Behance "Copini ecommerce" (캡처 기준으로 맞춤)

## 남은 일 / 주의
- 원본과 같은 구도의 사진(펜슬형 제품, 제품을 든 모델)이 있으면 교체
- 가격, 별점, 컬러칩, 리뷰·문의, 사업자 정보는 예시 값
- `03-COPINI-skin/README.md`의 운영 전 확인 사항 참고
- 연습용 시안입니다. 디자인은 다른 작가의 Behance 작업을 참고했으며 실제 판매 사이트가 아닙니다.
