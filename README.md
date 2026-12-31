# Hyunok Oh · 오현옥

[홈페이지 열기](https://hyunokoh.github.io/) · [기존 Google Sites](https://sites.google.com/site/hyunokoh/)

한양대학교 정보시스템학과 오현옥 교수의 개인 홈페이지입니다. GitHub Pages가 `main` 브랜치의 루트에서 정적 파일을 배포합니다. 별도 빌드 과정은 없습니다.

## 내용 수정

| 페이지 | 편집 파일 |
| --- | --- |
| 소개, 연락처, 최근 논문 | [index.html](index.html) |
| 약력 및 수상 경력 | [background/index.html](background/index.html) |
| 연구 과제 | [projects/index.html](projects/index.html) |
| 논문, 저서, 대외 발표 등 | [publications/index.html](publications/index.html) |
| 강의 및 공개 재생목록 | [teaching/index.html](teaching/index.html) |

- GitHub에서 해당 파일을 열고 연필 아이콘을 눌러 수정한 뒤 `main`에 커밋하면 사이트가 갱신됩니다.
- 논문은 분야별 목록의 `<li>` 하나가 한 건입니다. 새 항목은 검색에 자동으로 포함됩니다. 홈의 최근 논문 세 편은 별도 목록이며 논문 페이지의 `id`로 연결됩니다.
- 메뉴와 소개는 `class="ko"`와 `class="en"`에 각각 한국어와 영어를 넣습니다. 방문자의 언어 선택은 브라우저에 저장됩니다. 연구 실적과 강의 정보는 원문 언어를 사용합니다.
- 공통 디자인과 동작은 [site.css](assets/site.css)와 [site.js](assets/site.js)에 있습니다. 프로필 사진은 [hyunok-oh.jpg](assets/hyunok-oh.jpg)입니다.

기존 사이트와 자동 동기화되지 않습니다. 주소가 바뀐 외부 자료는 [링크 이전 기록](LINKS.md)을 참고하세요.

## 로컬 미리보기

이 디렉터리에서 `python3 -m http.server 8000 --bind 127.0.0.1`을 실행하고 [localhost:8000](http://localhost:8000/)을 엽니다.

## 서체

[Inter](assets/fonts/inter-LICENSE.txt)와 [Source Serif 4](assets/fonts/source-serif-4-LICENSE.txt)는 SIL Open Font License 1.1로 제공됩니다.
