# COPINI 코스메틱 스킨

`index.html`을 브라우저로 열면 됩니다.

## 파일
- index.html : 메인 (히어로, 카테고리, 추천, 띠배너1, 신상품, 베스트, 띠배너2, 팝업 2개)
- products.html, products-lip/face/cheek/eye.html : 상품목록
- product-detail.html, product-01 ~ 16.html : 상품상세
- cart.html, login.html, signup.html
- notice.html, review.html, qna.html, faq.html, board-view.html, board-write.html
- images/ : 원본(01-COPINI) 이미지 사본

## 수정 방법
- 색상·간격·글자 크기·두께·모서리: 각 HTML `<style>` 맨 위 `:root` 변수.
  CSS가 파일마다 인라인이므로 **전체 적용하려면 모든 HTML에 같은 수정**(편집기의 전체 바꾸기)이 필요합니다.
- 메인 영역은 `<section>` 단위라 통째로 옮기거나 지울 수 있습니다.
- 팝업은 `<div class="popups">` 블록을 지우면 사라집니다.

## 운영 전에 바꿔야 하는 임시 값
- 상품 가격·할인율, 배송비 정책, FAQ·공지 문구
- 푸터의 전화번호, 대표자, 사업자등록번호, 통신판매업 번호, 주소
- 리뷰·문의 내용과 평점(모두 예시 데이터)

## 참고
- 외부 CDN 사용: Swiper, Font Awesome, Pretendard, Cormorant Garamond
- 카페24 모듈/치환코드는 넣지 않은 디자인 마크업입니다. 업로드 시 이미지 경로를 바꿔 주세요.
