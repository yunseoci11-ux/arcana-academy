ARCANA ACADEMY v0.1.0
=====================

1. GitHub 업로드
- 이 폴더 안의 파일과 폴더를 모두 GitHub 저장소 최상위(root)에 업로드하세요.
- ZIP 파일 자체를 업로드하지 마세요.
- index.html, app.js, styles.css, manifest.webmanifest, sw.js, icon.svg가 저장소 첫 화면에 보여야 합니다.
- README-KO.txt와 supabase-setup.sql도 함께 올려도 됩니다.

2. GitHub Pages 공개
- 저장소 Settings > Pages
- Build and deployment: Deploy from a branch
- Branch: main / Folder: /(root)
- Save 후 공개 주소가 생성될 때까지 기다립니다.
- 사이트 주소는 https://깃허브아이디.github.io/arcana-academy/ 형태입니다.

3. 현재 버전의 저장 방식
- 기록은 브라우저의 localStorage에 자동 저장됩니다.
- 다른 기기나 다른 브라우저와 자동 동기화되지는 않습니다.
- 우측 상단 다운로드(↧) 버튼으로 JSON 백업을 받을 수 있습니다.
- 백업 복원은 다운로드 버튼을 마우스 오른쪽 클릭하는 방식으로 데스크톱에서 열 수 있습니다. 모바일에서는 브라우저 파일 입력을 직접 열 수 있도록 향후 별도 버튼을 추가할 예정입니다.
- 브라우저 데이터 삭제 또는 시크릿 모드 사용 시 기록이 사라질 수 있으니 주기적으로 백업하세요.

4. 클라우드 자동 저장
- 이 버전에는 클라우드 동기화가 아직 연결되어 있지 않습니다.
- supabase-setup.sql은 다음 단계에서 사용할 데이터베이스 테이블과 보안 정책의 초안입니다.
- Supabase 프로젝트와 인증 연결을 별도로 설정해야 기기 간 동기화가 작동합니다.
- GitHub 저장소에는 비밀번호, 서비스 롤 키, 개인 인증정보를 절대 올리지 마세요.

5. 주의
- 이 버전은 초기 작동 프로토타입입니다. 경험치 밸런스, 스토리 분기, NPC 상호작용, 성적 기반 성장 규칙은 테스트 후 조정할 예정입니다.
- 실제 열품타 API 연동은 구현되어 있지 않습니다. 열품타 로그인 정보나 인증 토큰을 이 앱에 입력하지 마세요.
