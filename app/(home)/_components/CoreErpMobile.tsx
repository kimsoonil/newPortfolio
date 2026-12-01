import Image from "next/image";
export default function CoreErpMobile() {
  return <section className="case-screenshots" id="mobile-review" aria-labelledby="mobile-review-title">
    <h2 id="mobile-review-title">모바일 메뉴·로그인 개선 · 2026.12.01</h2>
    <p>소유자 전용 무료 데모의 실제 화면입니다. CoreERP를 로고 형태로 표시하고 소제목을 줄여, 작은 화면에서 로그인 입력에 집중하도록 정리했습니다.</p>
    <ul><li>모바일 업무 메뉴를 펼치고 닫을 수 있으며 화면 선택 후 자동으로 닫힙니다. 역할별 메뉴·API 권한은 유지합니다.</li><li>CoreERP 워드마크와 작은 소제목을 적용하고 작업공간 설명 문장을 제거했습니다. 아이디에는 평상시 안내를 표시하지 않습니다.</li><li>비밀번호 아래에만 ‘영문·숫자·밑줄(_), 하이픈(-) · 최대 40자’를 안내하고 해당 규칙을 검사합니다. admin 기본값과 브라우저 비밀번호 자동 완성을 지원하며 비밀번호는 공개하지 않습니다.</li></ul>
    <p><strong>Java 62개 · React 70개 · Playwright 4개, 총 136개 통과.</strong> 최신 CI 5개 작업 성공. React 라인 96.86%(402/415)·분기 91.92%이며 브라우저 검사는 커버리지에 합산하지 않습니다.</p>
    <p>초기 CI에서 접힌 메뉴를 열지 않고 링크를 찾던 모바일 검사가 실패했습니다. 메뉴 열기·화면 이동 후 닫힘·320px 가로 넘침을 검사하도록 수정하고 재실행했습니다. 실제 원격 로그인과 390px 모바일 화면도 확인했습니다.</p>
    <div className="text-links"><a href="https://github.com/kimsoonil/CoreERP/actions/runs/46573123835" target="_blank" rel="noreferrer">최신 CI 통과 결과</a><a href="https://github.com/kimsoonil/CoreERP/blob/main/docs/mobile-ui.md" target="_blank" rel="noreferrer">모바일·로그인 변경 기록</a><a href="/evidence/coreerp-mobile-verification.json" target="_blank" rel="noreferrer">최신 검증 요약 JSON</a></div>
    <div className="mobile-review-grid">{[
      ["mobile-login-v2.jpg", "CoreERP 로고·작은 소제목·비밀번호 아래 안내가 적용된 모바일 로그인 화면", "로그인 · 비밀번호 아래에만 입력 안내"],
      ["mobile-menu-v2.jpg", "업무별 두 열로 펼쳐진 CoreERP 모바일 메뉴", "업무 메뉴 · 펼침·닫힘"],
      ["mobile-products-v2.jpg", "메뉴가 닫히고 상품 목록이 표시된 CoreERP 모바일 화면", "상품 목록 · 화면 이동 후 메뉴 닫힘"],
    ].map(([file, alt, caption]) => <figure key={file}><a href={`/coreerp-${file}`} target="_blank" rel="noreferrer"><Image src={`/coreerp-${file}`} alt={alt} width={390} height={844}/></a><figcaption>{caption} · 원본 열기</figcaption></figure>)}</div>
    <p>소유자 전용 무료 데모 · 업무용 운영 배포 전. 기존 계정·게임 데이터와 접근 권한은 변경하지 않았습니다.</p>
  </section>;
}
