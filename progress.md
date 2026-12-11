# 블로그 인수인계

## 현재 상태

- 2026년 12월 2주차(50W) [덜 내리는 소중함](https://market-notes-drab.vercel.app/blog/December-week2-record) 발행 완료(`3964dd1`). Vercel 배포 성공. Chrome에서 홈 카드·썸네일·본문·성과표·매수 9건을 확인했다.
- `pnpm build` 57개 페이지 통과. `pnpm lint`는 기존 오류 4개(TOC, StockChart, SearchDialog, ThemeToggle)와 경고 2개(PostCard, GiscusComments)로 실패했다. 앱 코드는 변경하지 않았다.

## 다음 주 기록

- 51W 메모와 최신 시트를 받아 [작성 절차](README.md)에 따라 초안을 만든다. 문체와 전주 비교는 사용자 수정이 반영된 [50W 발행본](content/posts/2026/December-week2-record.md)을 기준으로 한다.
- 전주 평가금 128,570,784원, 주간 -1.55%, 순수 현금 2.59%. 현금을 줄인 뒤에도 하락장에서 시장보다 덜 내렸는지 살펴본다. 시트의 현금성 합계에는 ETF·채권이 포함될 수 있다.
- 초안은 `docs/preview/`에 둔다. [상세 조회](src/lib/mdx.ts)는 draft를 걸러내지 않아 발행 승인 전에 `content/posts/`를 푸시하면 직접 주소로 노출될 수 있다.

## 별도 확인 사항

- 11월 3주차 글의 ‘PER 3배 밑’은 시트(하닉 4.2, 삼전 5.7)와 기준이 다를 수 있다. 48W 미국 국채 수익금은 평가금에서 원금을 뺀 값과 406원 차이가 난다. 두 건 모두 원인 미확인.
- [트레일링 스탑 백테스트](docs/research/trailing-stop-backtest.md)는 미발행이며 Yahoo 단일 시세와 일부 이벤트만 검산했다. 2020·2022년 추가 검증은 사용자 판단 대기다.
- 투자 원칙은 [주식 리포트](../stock-daily-report/progress.md)와 대조한다. 공통 재진입 조건은 미합의이며 과거 거래에 새 규칙을 소급하지 않는다.
- 다음 학습 주제는 EPS 하향과 PER 관계에 영향을 주는 매출·마진·주식 수 가정이다.
