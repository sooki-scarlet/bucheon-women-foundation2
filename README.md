# 부천여성청소년재단 - 맘편한 임산부 우선이용

단순 구조(bucheon-maternity-pass)의 디자인 시스템을 복층 구조에 적용한 프로젝트입니다.

## 파일 구조

```
├── index.html          # 메인 랜딩 페이지 (재단 로고 이미지)
├── ilshim.html         # 일쉼지원센터 페이지 (텍스트 로고)
├── inst.html           # 기관 페이지 (텍스트 로고)
├── css/
│   ├── common.css      # 공통 디자인 시스템
│   └── components.css  # 컴포넌트 스타일
├── js/
│   ├── common.js       # 공통 기능
│   └── data.js         # 프로그램 데이터
└── assets/
    └── logo.png        # 재단 로고 (메인 페이지용)
```

## 로고 구분

| 페이지 | 로고 타입 | 내용 |
|--------|----------|------|
| **index.html** | 이미지 | `assets/logo.png` (재단 로고) |
| **ilshim.html** | 텍스트 | "부천시 일쉼지원센터" |
| **inst.html** | 텍스트 | "부천시 건강가정지원센터" 등 |

## 디자인 특징

- **색상**: 핑크→볼라 그라데이션 (#EC4899 → #7C3AED)
- **레이아웃**: 모바일 퍼스트 (max-width: 480px)
- **폰트**: Noto Sans KR
- **카드 UI**: 둥근 모서리, 그림자, 그라데이션

## GitHub Pages 설정

1. Settings → Pages
2. Source: Deploy from a branch
3. Branch: main → / (root)
4. Save

## 로고 추가 방법

`assets/logo.png`에 재단 로고 이미지를 추가하세요.
(기존 저장소에서 복사: bucheon-maternity-pass/logo.png)