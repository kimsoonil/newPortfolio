import Image from "next/image";
const screens = [
  { file: "product", alt: "390px CoreERP 상품 수정 폼: 정수 판매가 오류 안내와 하단 저장 영역", caption: "상품 관리 · SKU로 수정·필드 오류 안내" },
  { file: "stock", alt: "390px CoreERP 재고 상세와 조정 폼: 현재·예약·가용 수량과 잘못된 차감 안내", caption: "창고 재고 · 가용 수량·조정 검증" },
  { file: "report", alt: "390px CoreERP 매출 차트와 터치로 선택한 기간별 금액 안내", caption: "매출 통계 · 차트 터치·기간별 금액" },
];
export default function CoreErpStockReports() {
  return <section className="case-screenshots" id="stock-reports-mobile" aria-labelledby="stock-reports-title">
    <h2 id="stock-reports-title">모바일 상품·재고 관리와 매출 통계</h2>
    <p>2026.12.01 · 상품·재고의 관리 버튼을 찾고, 수량과 기간별 매출을 확인하는 과정을 보완했습니다. 아래는 별도 합성 DB를 사용하는 CI Chromium의 실제 390px 실행 화면입니다.</p>
    <ul><li>상품 SKU를 눌러 수정 폼을 열고, 재고 SKU에서는 현재고·예약·가용 수량을 확인합니다. 읽기 역할에는 재고 조정 입력을 제공하지 않습니다.</li><li>모바일 검색·입력 폼과 하단 버튼을 정리하고, 소수 판매가·안전재고·잘못된 증감 수량·공백 사유를 필드에서 안내합니다. 예약 수량을 침해하는 차감도 요청 전에 차단합니다.</li><li>최근 7일·30일·이번 달로 매출 기간을 빠르게 선택합니다. 빈 날짜·역순 기간·366일 초과 조회를 막고, 조회 실패를 0원 실적으로 표시하지 않습니다.</li><li>차트 막대를 누르면 날짜·매출·출고 건수를 읽을 수 있습니다. 큰 금액 줄바꿈과 표 내부 가로 스크롤을 적용하고, 금액 합계는 BigInt 정밀도를 유지합니다.</li></ul>
    <p><strong>Java 62개 · React 80개 · Playwright 6개, 총 148개 통과.</strong> 상품·재고·매출 개선 당시 CI 5개 작업 성공. React 라인 97.30%(433/445)·분기 93.75%이며, 브라우저 검사는 커버리지에 합산하지 않습니다.</p>
    <p>320px·390px에서 상품·재고 폼의 잘못된 입력 차단, 매출 차트 선택과 기간 오류, 페이지 가로 넘침을 확인했습니다. 1280px·390px 발주→입고→판매→출고→취소와 재고·매출 복원 검사도 함께 통과했습니다. 실제 iOS·Android 기기 키보드 검증은 별도입니다.</p>
    <div className="text-links"><a href="https://github.com/kimsoonil/CoreERP/actions/runs/46579645323" target="_blank" rel="noreferrer">상품·재고·매출 CI 기록</a><a href="https://github.com/kimsoonil/CoreERP/blob/main/docs/mobile-stock-reports.md" target="_blank" rel="noreferrer">상품·재고·통계 개선 기록</a><a href="/evidence/coreerp-stock-reports-verification.json" target="_blank" rel="noreferrer">상품·재고·매출 검증 기록</a></div>
    <div className="mobile-review-grid">{screens.map((screen) => <figure key={screen.file}><a href={`/coreerp-stock-reports-${screen.file}.png`} target="_blank" rel="noreferrer"><Image src={`/coreerp-stock-reports-${screen.file}.png`} alt={screen.alt} width={390} height={844}/></a><figcaption>{screen.caption} · 원본 열기</figcaption></figure>)}</div>
    <p>소유자 전용 무료 데모 · 업무용 운영 배포 전. 기존 게임 데이터·백엔드·접근 권한은 변경하지 않았습니다.</p>
  </section>;
}
