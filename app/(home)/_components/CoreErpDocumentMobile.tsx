import Image from "next/image";
const screens = [
  { file: "purchase", height: 1153, alt: "390px CoreERP 발주 입력 폼: 선택된 창고·공급업체, 품목 수, 넓은 수량·단가 입력과 하단 저장 영역", caption: "발주 입력 · 선택값 표시·수량·단가" },
  { file: "receipt", height: 1217, alt: "390px CoreERP 부분 입고 상세: 10개 중 4개 입고, 남은 수량 6개와 이번 입고 수량 입력", caption: "부분 입고 · 남은 수량·범위 안내" },
  { file: "shipment", height: 1217, alt: "390px CoreERP 판매 주문 출고 완료 상세와 출고 취소 작업", caption: "판매·출고 · 주문 상세·상태별 작업" },
];
export default function CoreErpDocumentMobile() {
  return <section className="case-screenshots" id="document-mobile" aria-labelledby="document-mobile-title">
    <h2 id="document-mobile-title">발주·입고·판매·출고 폼 개선 기록</h2>
    <p>2026.12.01 · 좁은 화면에서 문서를 열고 품목·수량을 입력하는 흐름을 보완했습니다. 아래는 별도 합성 DB를 사용한 390px Chromium 브라우저 검사의 실제 실행 화면입니다.</p>
    <ul><li>문서 번호를 눌러 상세를 열 수 있어 표 끝의 보기 버튼까지 가로로 이동할 필요가 없습니다.</li><li>상태 필터·등록 버튼과 상품 검색·추가 버튼을 모바일에서 세로로 배치하고 수량·단가 입력을 화면 폭에 맞췄습니다. 생성 모달 본문과 하단 버튼 영역을 분리했습니다.</li><li>잘못된 수량·단가는 필드에서 안내하고, 미입고 수량을 초과하면 입고 확정을 차단합니다. 창고·거래처 선택 후 이름이 입력칸에 남도록 검색어와 표시값을 분리했습니다.</li></ul>
    <p><strong>Java 62개 · React 74개 · Playwright 5개, 총 141개 통과.</strong> 업무 폼 검증 당시 CI의 프론트엔드·백엔드·브라우저·Docker·SQL 검증 5개 작업이 모두 성공했습니다. React 라인 96.91%(409/422)·분기 92.82%이며, Playwright 검사는 커버리지에 합산하지 않습니다.</p>
    <p>1280px·390px에서 발주 승인 → 4개·6개 부분 입고 → 3개 판매 예약 → 출고 → 취소를 실행했습니다. 출고 시 매출 +3,000원·1건, 취소 후 재고 10개·예약 0개와 매출 원복을 확인했습니다. 모달 종료 전에 메뉴를 찾던 검사 오류도 수정해 재검증했습니다.</p>
    <div className="text-links"><a href="https://github.com/kimsoonil/CoreERP/actions/runs/46577184886" target="_blank" rel="noreferrer">업무 폼 CI 기록</a><a href="https://github.com/kimsoonil/CoreERP/blob/main/docs/mobile-documents.md" target="_blank" rel="noreferrer">폼 개선·검증 기록</a><a href="/evidence/coreerp-document-mobile-verification.json" target="_blank" rel="noreferrer">업무 폼 검증 기록</a></div>
    <div className="mobile-review-grid">{screens.map((screen) => <figure key={screen.file}><a href={`/coreerp-document-mobile-${screen.file}.png`} target="_blank" rel="noreferrer"><Image src={`/coreerp-document-mobile-${screen.file}.png`} alt={screen.alt} width={390} height={screen.height}/></a><figcaption>{screen.caption} · 원본 열기</figcaption></figure>)}</div>
    <p>실제 배포본에서는 소유자 로그인·선택값 표시·폼 입력·초과 입고 차단·출고 확인창 닫기를 확인했습니다. 원격 DB에 새 거래를 저장하거나 재고를 변경하지 않았습니다. 모바일 검증은 CI Chromium 기준이며 실제 iOS·Android 키보드 검증은 별도입니다.</p>
    <p>소유자 전용 무료 데모 · 업무용 운영 배포 전. 기존 게임 데이터와 접근 권한은 유지합니다.</p>
  </section>;
}
