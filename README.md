# 게임 프로젝트 매니저 포트폴리오

14년 경력의 게임 업계 프로젝트 매니저 개인 포트폴리오 웹사이트입니다.

## 🎮 주요 기능

- **반응형 디자인**: 모든 디바이스에서 최적화된 사용자 경험
- **현대적인 UI/UX**: 그라디언트 기반의 세련된 디자인
- **인터랙티브 요소**: 스크롤 애니메이션, 타이핑 효과, 포트폴리오 필터링
- **포트폴리오 섹션**: 다양한 게임 프로젝트들을 카테고리별로 분류
- **스킬 시각화**: 진행률 바를 통한 역량 표시
- **경력 타임라인**: 14년간의 커리어 여정을 시각적으로 표현
- **연락처 폼**: 인터랙티브한 문의 양식

## 🛠️ 기술 스택

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: CSS Grid, Flexbox, CSS 애니메이션
- **Icons**: Font Awesome 6
- **Fonts**: Inter, Noto Sans KR
- **Server**: Node.js HTTP Server
- **Process Manager**: PM2
- **Version Control**: Git

## 🚀 설치 및 실행

### 로컬 개발 환경 설정

1. 저장소 클론
```bash
git clone <repository-url>
cd gaming-pm-portfolio
```

2. 의존성 설치
```bash
npm install
```

3. 개발 서버 시작
```bash
npm run start
```

4. 브라우저에서 확인
```
http://localhost:3000
```

### PM2 명령어

- 서버 시작: `npm run start` 또는 `npx pm2 start ecosystem.config.js`
- 서버 중지: `npm run stop` 또는 `npx pm2 stop gaming-pm-portfolio`
- 서버 재시작: `npm run restart` 또는 `npx pm2 restart gaming-pm-portfolio`
- 로그 확인: `npx pm2 logs gaming-pm-portfolio`
- 상태 확인: `npx pm2 status`

## 📁 프로젝트 구조

```
gaming-pm-portfolio/
├── index.html              # 메인 HTML 파일
├── styles.css              # 스타일시트
├── script.js               # JavaScript 기능
├── server.js               # Node.js HTTP 서버
├── ecosystem.config.js     # PM2 설정
├── package.json            # 프로젝트 설정
├── README.md               # 프로젝트 문서
├── .gitignore             # Git 무시 파일
└── logs/                  # 서버 로그 디렉토리
```

## 🎨 주요 섹션

### 1. Hero Section
- 임팩트 있는 자기소개
- 애니메이션 효과가 적용된 타이핑 텍스트
- Call-to-Action 버튼

### 2. About Me
- 상세한 경력 소개
- 성과 지표 (완료 프로젝트, 경력 년수, 협업 개발자)
- 전문 분야 목록

### 3. Portfolio
- 카테고리별 프로젝트 필터링 (모바일, PC/콘솔, VR/AR)
- 각 프로젝트의 상세 정보
- 기술 스택 태그
- 프로젝트 성과

### 4. Skills & Expertise
- 4개 카테고리로 분류된 전문 역량
- 시각적 진행률 바
- 자격증 및 인증 정보

### 5. Career Experience
- 시간순 경력 타임라인
- 각 포지션별 주요 성과
- 담당 업무 및 책임

### 6. Contact
- 연락처 정보
- 인터랙티브 문의 양식
- 소셜 미디어 링크

## 🎯 특별 기능

### 애니메이션
- 스크롤 기반 요소 등장 효과
- 카운터 애니메이션
- 스킬 바 진행 애니메이션
- 타이핑 효과

### 인터랙션
- 포트폴리오 필터링
- 스무스 스크롤링
- 반응형 네비게이션
- 알림 시스템

### 이스터 에그
- 코나미 코드 (↑↑↓↓←→←→BA) 입력 시 특별 효과 활성화

## 🔧 커스터마이징

### 개인 정보 수정
1. `index.html`에서 개인 정보, 경력, 프로젝트 내용 수정
2. `styles.css`에서 색상 테마나 스타일 커스터마이징
3. 프로젝트 이미지나 아바터 추가 가능

### 스타일 테마
CSS 변수를 통해 쉽게 색상 테마 변경 가능:
```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --accent-color: #f093fb;
    /* ... */
}
```

## 📱 반응형 지원

- 데스크톱 (1200px+)
- 태블릿 (768px - 1199px)
- 모바일 (767px 이하)

## 🌐 브라우저 지원

- Chrome (최신 2개 버전)
- Firefox (최신 2개 버전)
- Safari (최신 2개 버전)
- Edge (최신 2개 버전)

## 📊 성능 최적화

- CSS Grid와 Flexbox를 활용한 효율적 레이아웃
- 이미지 최적화 및 지연 로딩
- CSS 애니메이션을 통한 부드러운 사용자 경험
- PM2를 통한 프로세스 관리

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 있습니다.

## 📞 연락처

- 이메일: gamepm@example.com
- LinkedIn: linkedin.com/in/game-pm
- 포트폴리오: [Live Demo](https://your-portfolio-url.com)

---

**Made with ❤️ by Gaming Project Manager**