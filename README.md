# 챌러스(Challus) 프로토타입 · shadcn/ui 버전

UT1(챌린지 개설·초대), UT2(정보 확인·수정), UT3(인증)을 React + Tailwind + shadcn/ui 컴포넌트로 다시 만든 프로젝트예요.

| 주소 | 내용 |
|---|---|
| `…/ut1.html` | UT1 챌린지 개설 & 친구 초대 |
| `…/ut2.html` | UT2 챌린지 정보 & 수정 |
| `…/ut3.html` | UT3 챌린지 인증 |
| `…/` (index) | 위 세 개로 가는 링크 모음 |

Useberry 스크립트는 `ut1.html`, `ut2.html`, `ut3.html`의 `</body>` 바로 앞에 이미 들어 있어요.

## GitHub에 올려서 배포하기 (코딩 없이)

1. GitHub에서 새 저장소를 만들어요. 공개(Public)로 만들어야 Pages가 무료예요.
2. 압축을 푼 폴더 **안의 파일과 폴더를 전부** 저장소 화면에 끌어다 놓고 Commit 해요. (폴더 자체가 아니라 폴더 안의 내용물이에요. `index.html`이 맨 위에 보여야 해요.)
3. **`.github` 폴더는 숨김 폴더라 끌어다 놓아도 안 올라갈 때가 많아요.** 올라갔는지 확인하고, 없으면 아래처럼 직접 만들어요.
   - 저장소에서 `Add file → Create new file`
   - 파일 이름 칸에 `.github/workflows/deploy.yml` 이라고 입력 (슬래시를 입력하면 폴더가 자동으로 만들어져요)
   - 아래 내용을 붙여넣고 Commit

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm install
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

4. 저장소의 `Settings → Pages` 에서 **Source를 `GitHub Actions`** 로 바꿔요.
5. 저장소 위쪽 `Actions` 탭에서 초록색 체크가 뜨면 배포 완료예요. (1~3분 걸려요)
6. 주소는 `https://내아이디.github.io/저장소이름/ut1.html` 형태예요.

빨간 ✗가 뜨면 해당 실행을 눌러서 빨간 줄의 오류 메시지를 복사해 Claude에게 보내주세요.

## 내 컴퓨터에서 확인하고 싶다면
```
npm install
npm run dev
```

## 구조
- `src/components/ui/` : shadcn/ui 컴포넌트 (Button, Input, Label, Popover, Calendar, Dialog, Tabs, DropdownMenu, Badge, Sonner)
- `src/components/` : 챌러스 화면 (폼, 상세 페이지, 카메라, 인증글 보기 등)
- `src/ut1.jsx`, `ut2.jsx`, `ut3.jsx` : 각 테스트의 시나리오
- `src/lib/challenge.js` : 날짜·기간·시간 계산
- 컴포넌트를 더 추가하려면 `npx shadcn@latest add <이름>` (components.json 설정 포함)
