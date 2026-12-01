import Image from "next/image";
const screens = [
  { file: "supplier", alt: "390px 공급업체 수정: 코드와 공백 이름 오류 안내", caption: "거래처 · 코드로 수정·입력 오류 안내" },
  { file: "warehouse", alt: "390px 창고 수정 폼과 저장·닫기 버튼", caption: "창고 · 모바일 입력 폼" },
  { file: "audit", alt: "390px 읽기 전용 감사 기록 상세", caption: "감사 로그 · 첫 열에서 기록 전체 읽기" },
  { file: "batch-run", alt: "390px 일별 집계 실행 이력 상세와 실행 ID", caption: "집계 배치 · 실행 이력·결과 확인" },
];
export default function CoreErpMobileOperations() {
  return <section className="case-screenshots" id="operations-mobile" aria-labelledby="operations-mobile-title">
    <h2 id="operations-mobile-title">모바일 거래처·창고·감사 로그·집계 배치</h2>
    <p>2026.12.01 · 표 오른쪽의 관리 기능을 찾기 어려웠던 화면을 정리했습니다. 아래는 별도 합성 DB와 실제 Java API를 사용하는 CI Chromium의 390px 검증 화면입니다.</p>
    <ul>
      <li>공급업체·고객사·창고는 첫 열의 코드로 수정 폼을 엽니다. 잘못된 코드·공백 이름을 필드에서 안내하고 검색 초기화로 전체 목록으로 돌아갑니다. 사용 중지 실패도 확인 창에서 읽을 수 있습니다.</li>
      <li>감사 로그는 첫 열에서 상세를 열어 일시·사용자·작업·대상·긴 세부 내용을 읽습니다. 기록은 읽기 전용이며 창 안에서 줄바꿈됩니다.</li>
      <li>집계 결과와 실행 이력은 기준일을 눌러 상세를 엽니다. 실패·중단 이력은 상세 창에서도 재처리할 수 있으며 대기 중 버튼 잠금, 실패 안내와 재실행 결과를 확인합니다.</li>
      <li>잘못된 실행 날짜·빈 조회 기간·역순·366일 초과 조회를 요청 전에 차단하고 이전 결과를 숨깁니다. 최근 7일·어제까지로 기간을 복구하고, 상세 표는 내부에서 가로 스크롤합니다.</li>
    </ul>
    <p><strong>Java 62개 · React 88개 · Playwright 7개, 총 157개 통과.</strong> 거래처·운영 화면 개선 당시 CI 5개 작업 성공. React 라인 97.19%(450/463)·분기 94.11%(496/527). 브라우저 검사는 커버리지에 합산하지 않습니다.</p>
    <p>320px·390px에서 공급업체·고객사·창고 폼·검색, 감사 상세, 실제 집계 실행과 재실행의 변경 없음 결과, 결과/이력 상세와 화면 넘침을 검증했습니다. 긴 오류·실패 재처리·대기 잠금은 React 테스트로 확인했습니다. 실제 iOS·Android 기기 키보드 검증은 별도입니다.</p>
    <div className="text-links"><a href="https://github.com/kimsoonil/CoreERP/actions/runs/46657933552" target="_blank" rel="noreferrer">거래처·운영 화면 CI 기록</a><a href="https://github.com/kimsoonil/CoreERP/blob/main/docs/mobile-operations.md" target="_blank" rel="noreferrer">거래처·감사·배치 개선 기록</a><a href="/evidence/coreerp-mobile-operations-verification.json" target="_blank" rel="noreferrer">거래처·운영 화면 검증 기록</a></div>
    <div className="mobile-review-grid operations-review-grid">{screens.map((screen) => <figure key={screen.file}><a href={`/coreerp-mobile-operations-${screen.file}.png`} target="_blank" rel="noreferrer"><Image src={`/coreerp-mobile-operations-${screen.file}.png`} alt={screen.alt} width={390} height={844}/></a><figcaption>{screen.caption} · 원본 열기</figcaption></figure>)}</div>
    <p>소유자 전용 무료 데모 · 업무용 운영 배포 전. 기존 게임 데이터·백엔드·접근 권한은 변경하지 않았습니다.</p>
  </section>;
}
