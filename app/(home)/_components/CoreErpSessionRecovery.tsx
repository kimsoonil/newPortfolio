import Image from "next/image";
export default function CoreErpSessionRecovery() {
  return <section className="case-screenshots" id="session-recovery" aria-labelledby="session-recovery-title">
    <h2 id="session-recovery-title">세션 복구와 배포본 전체 업무 검증</h2>
    <p>2026.12.01 · 기존 소유자 전용 운영 주소에 수정본을 반영하고 다시 로그인해, 별도 합성 상품으로 실제 발주부터 출고 취소·집계까지 확인했습니다. 실제 고객·회사 데이터는 사용하지 않았습니다.</p>
    <ul>
      <li>무료 서버의 휴면 후 기동에 약 100초가 걸린 기록을 확인했습니다. 로그인 준비는 최대 2분 동안 보안 토큰 조회만 재시도하고, 비밀번호와 업무 변경 요청은 자동으로 다시 보내지 않습니다.</li>
      <li>같은 순간의 중복 실행을 막고, 만료된 세션의 403을 권한 오류와 구분합니다. 재로그인 뒤 늦게 도착한 이전 응답은 새 세션을 종료하거나 덮어쓰지 않습니다. 연결이 끊긴 변경은 처리 결과를 먼저 확인하도록 안내합니다.</li>
      <li>발주 #122의 10개를 4개·6개로 입고했습니다. 판매 #97에서 3개 예약 시 현재/예약/가용 10/3/7, 출고 후 7/0/7과 매출 3,000원·1건을 확인했습니다. 출고 취소 후 10/0/10·0원·0건으로 복원됐습니다.</li>
      <li>11월 30일 일별 집계는 166,000원·3건으로 원본 통계와 일치했고, 재실행은 기존 집계를 유지했습니다. 발주·입고·판매·출고·취소의 감사 기록도 남았습니다. 검증용 문서와 재고 10개는 합성 이력으로 보존합니다.</li>
      <li>배포나 연결 문제로 화면을 읽지 못하면 빈 화면 대신 명시적인 다시 열기 안내를 제공합니다. 새로 여는 동작이 업무를 자동 재실행하지 않습니다.</li>
    </ul>
    <p><strong>Java 62개 · React 101개 · Playwright 10개, 총 173개 통과.</strong> CI 5개 작업 성공. React 라인 97.53%(514/527)·분기 93.12%(528/567). API마다 300ms를 지연한 전체 거래 흐름, 1.2초 지연 중 연속 클릭, 실제 서버 로그아웃·재로그인과 이전 401 응답 경합, 토큰 503 후 로그인 1회 전송을 검사했습니다.</p>
    <p>소유자 전용 운영 주소 배포 · 합성 데이터 검증. 무료 서버의 휴면과 사용량 제한은 남아 있으며, 실제 업무 데이터 운영·상시 가용성을 보장하는 결과는 아닙니다. 물리 모바일 기기와 다양한 실제 통신망 검증은 별도입니다.</p>
    <div className="text-links"><a href="https://github.com/kimsoonil/CoreERP/actions/runs/46668137627" target="_blank" rel="noreferrer">최신 CI 통과 결과</a><a href="https://github.com/kimsoonil/CoreERP/blob/main/docs/session-resilience.md" target="_blank" rel="noreferrer">세션·실제 배포 검증 기록</a><a href="/evidence/coreerp-session-resilience.json" target="_blank" rel="noreferrer">최신 검증 요약 JSON</a></div>
    <div className="case-screen-grid"><figure><a href="/coreerp-release-stock-restored.jpg" target="_blank" rel="noreferrer"><Image src="/coreerp-release-stock-restored.jpg" alt="실제 배포본에서 출고 취소 후 검증 상품의 현재고 10 예약 0 가용 10 복원" width={1470} height={690}/></a><figcaption>출고 취소 후 재고 복원 · 소유자 계정·합성 상품</figcaption></figure><figure><a href="/coreerp-release-daily-batch.jpg" target="_blank" rel="noreferrer"><Image src="/coreerp-release-daily-batch.jpg" alt="실제 배포본의 11월 30일 집계 상세 166000원과 품목별 금액" width={1470} height={690}/></a><figcaption>일별 집계와 원본 통계 일치 · 실제 배포본</figcaption></figure></div>
  </section>;
}
