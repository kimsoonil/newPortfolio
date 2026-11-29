import previousResult from "../../../public/evidence/coreerp-soak-comparison.json";
import result from "../../../public/evidence/coreerp-final-comparison.json";
const docs="https://github.com/kimsoonil/CoreERP/blob/main/docs/";
const n=(v:number)=>v.toLocaleString("ko-KR");
export default function CoreErpOptimization(){
 const first=previousResult.before, previous=result.before, current=result.after;
 const rows:[string,number,number,number][]=[
  ["전체 p50",first.all.p50Ms,previous.all.p50Ms,current.all.p50Ms],
  ["전체 p95",first.all.p95Ms,previous.all.p95Ms,current.all.p95Ms],
  ["재고 조회 · 마지막 1분 p95",first.operations.inventory.lastFullMinute.p95Ms,previous.operations.inventory.lastFullMinute.p95Ms,current.operations.inventory.lastFullMinute.p95Ms],
  ["매출 조회 · 마지막 1분 p95",first.operations.salesReport.lastFullMinute.p95Ms,previous.operations.salesReport.lastFullMinute.p95Ms,current.operations.salesReport.lastFullMinute.p95Ms],
  ["주문 예약 · 전체 p95",first.operations.reserve.overall.p95Ms,previous.operations.reserve.overall.p95Ms,current.operations.reserve.overall.p95Ms],
  ["출고 · 전체 p95",first.operations.ship.overall.p95Ms,previous.operations.ship.overall.p95Ms,current.operations.ship.overall.p95Ms],
  ["출고 취소 · 전체 p95",first.operations.cancelShipment.overall.p95Ms,previous.operations.cancelShipment.overall.p95Ms,current.operations.cancelShipment.overall.p95Ms],
 ];
 return <section className="case-walkthrough" aria-labelledby="optimization-title">
  <h2 id="optimization-title">p50·쓰기 회귀의 추가 분석과 재측정</h2>
  <p>2026년 11월 29일, 매출 세 조회를 한 SQL·한 스냅샷으로 통합하고 계정 상태 조회와 같은 날짜의 집계 버전 중복 갱신을 줄였습니다. 인덱스 제거 후보는 읽기 지연이 커져 채택하지 않았고 최종안에는 인덱스를 유지했습니다. 금액·기간 경계·취소·순위·상위 100개 결과와 변경 감지 버전을 검증했습니다.</p>
  <div className="walkthrough-table"><table><caption>각 15분·8세션·조회 작업 6개/쓰기 2개 · 단위 ms</caption><thead><tr><th>지표</th><th>최초 · 11/28</th><th>기준 재측정 · 11/29</th><th>최종 · 11/29</th></tr></thead><tbody>
   {rows.map(([label,a,b,c])=><tr key={label}><th scope="row">{label}</th><td>{a}</td><td>{b}</td><td>{c}</td></tr>)}
   <tr><th scope="row">전체 응답 수</th><td>{n(first.all.requests)}건</td><td>{n(previous.all.requests)}건</td><td>{n(current.all.requests)}건</td></tr>
  </tbody></table></div>
  <p>이전 중앙값·쓰기 회귀와 실패 후보도 원본에 보존했습니다. 인접한 두 열이 같은 날의 기준·최종 비교이며 최초 열은 이전 날짜의 참고값입니다. 같은 대기 시간을 두는 closed-loop 측정이므로 완료 요청·사이클 수는 달라집니다. 오류·재고·업무별 원본도 공개합니다.</p>
  <p className="measurement-note">취소 p95는 4.94→4.98ms, 최대 지연은 72.01→90.27ms로 증가했고 최종 분별 p95도 6.95→7.82ms여서 모든 회귀를 해결한 것은 아닙니다. 동일 설정의 각 1회 로컬 관측이며 JVM·OS·온도·외부 부하의 기여도를 모두 분리하지 않았습니다. 인덱스의 HOT 제약과 큰 확정 데이터에서 단일 SQL의 메모리·임시 파일 비용도 남습니다. ERP는 운영 배포 전입니다.</p>
  <div className="text-links"><a href={docs+"soak-write-recovery.md"} target="_blank" rel="noreferrer">추가 원인·수정·실측·재현</a><a href={docs+"evidence/soak-final-comparison.json"} target="_blank" rel="noreferrer">직전 버전 대비 원본</a><a href={docs+"evidence/soak-final/recovery-soak.json"} target="_blank" rel="noreferrer">현재 전체 검증 결과</a><a href={docs+"soak-optimization.md"} target="_blank" rel="noreferrer">이전 읽기 개선·쓰기 회귀 기록</a></div>
 </section>;
}
