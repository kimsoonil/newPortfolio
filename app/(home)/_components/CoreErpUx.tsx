import Image from "next/image";
export default function CoreErpUx() {
  return <section className="case-screenshots" aria-labelledby="ux-title">
    <h2 id="ux-title">업무 화면 구성</h2>
    <p>2026.11.30 · ERPNext의 업무별 메뉴와 Odoo의 처리 동선을 참고해, 필요한 화면을 찾고 다음 작업으로 이동하는 과정을 정리했습니다. 아래는 소유자 전용 무료 데모에서 촬영한 실제 화면이며 데이터는 합성 예시입니다.</p>
    <ul>
      <li>구매·판매, 상품·재고, 거래처, 분석·운영으로 메뉴를 묶고 현재 화면명을 표시했습니다. 역할별 메뉴·API 권한은 유지합니다.</li>
      <li>현황 수치에서 관련 목록으로 바로 이동하고, 발주 승인·부분 입고·판매 예약·출고 확정의 재고 영향을 안내합니다.</li>
      <li>표의 행 간격과 숫자 정렬을 정리하고 페이지·전체 건수를 한글로 표시했습니다. 서버 페이지 이동과 390px 모바일 화면의 가로 넘침을 확인했습니다.</li>
      <li>로그인은 admin만 기본 입력하며 비밀번호는 브라우저 자동 완성을 지원합니다. 아이디 40자·허용 문자, 비밀번호 40자·영문·숫자·밑줄·하이픈 허용 문자를 검사합니다.</li>
    </ul>
    <p><strong>Java 62개 · React 101개 · Playwright 10개 = 총 173개 통과.</strong> 백엔드·프론트엔드·브라우저·Docker·SQL 검증의 CI 5개 작업이 모두 성공했습니다. React 라인 커버리지는 97.53%(514/527), 분기는 93.12%입니다. Playwright는 커버리지에 합산하지 않았습니다.</p>
    <div className="text-links"><a href="https://github.com/kimsoonil/CoreERP/actions/runs/46668137627" target="_blank" rel="noreferrer">최신 CI 통과 결과</a><a href="https://github.com/kimsoonil/CoreERP/blob/main/docs/ui-ux.md" target="_blank" rel="noreferrer">UI/UX 판단·입력 검증 기록</a><a href="/evidence/coreerp-ui-verification.json" target="_blank" rel="noreferrer">11월 30일 UI 검증 기록</a></div>
    <div className="case-screen-grid"><figure><a href="/coreerp-ui-dashboard.jpg" target="_blank" rel="noreferrer"><Image src="/coreerp-ui-dashboard.jpg" alt="개선된 CoreERP 대시보드: 업무별 메뉴, 재고 현황과 관련 목록 링크, 업무 처리 순서" width={1470} height={690}/></a><figcaption>업무별 메뉴·현황에서 목록 이동 · 업무 현황 데모 화면</figcaption></figure><figure><a href="/coreerp-ui-products.jpg" target="_blank" rel="noreferrer"><Image src="/coreerp-ui-products.jpg" alt="개선된 CoreERP 상품 목록: 검색, 간격을 줄인 표와 한글 서버 페이지 안내" width={1470} height={690}/></a><figcaption>상품 검색·표 밀도·서버 페이지 이동 · 원본 열기</figcaption></figure></div>
    <p>소유자 전용 무료 데모이며 업무용 운영 배포 전입니다. 무료 서버의 휴면·사용량 제한이 있고, 이번 검증은 운영 처리량이나 모든 사용성·접근성 조건을 보장하지 않습니다.</p>
  </section>;
}
