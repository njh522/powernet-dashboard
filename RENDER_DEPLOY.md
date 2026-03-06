# Render 배포 가이드 (Static Site)

현재 프로젝트는 HTML, CSS, JavaScript로 이루어진 정적 파일(Static Files)입니다. Render에서는 이를 무료로 가장 빠르고 쉽게 배포할 수 있는 **Static Site** 기능을 제공합니다.

## 배포를 위한 준비 (GitHub 연동)

Render에 파일을 바로 올리는 것보다, GitHub을 거쳐서 연동하는 것이 정석이자 가장 편리한 방법입니다.

### 1단계: GitHub에 소스코드 올리기
1. [GitHub](https://github.com/) 에 접속하여 로그인(또는 회원가입) 합니다.
2. 우측 상단의 **`+` 버튼**을 누르고 **`New repository`**를 클릭합니다.
3. Repository name 에 `powernet-dashboard` 라고 입력하고 **`Create repository`** 버튼을 누릅니다.
4. 방금 만든 대시보드 폴더(`.gemini/antigravity/scratch/powernet-dashboard/`)를 엽니다.
5. 폴더 안의 파일들(`index.html`, `styles.css`, `script.js`, `README.md`)을 복사하거나 드래그 앤 드롭하여 브라우저의 GitHub 화면(`uploading an existing file` 클릭 후)에 올리고 **Commit changes**를 누릅니다.
   *(또는 VS Code나 Git Bash를 사용할 수 있다면 터미널에서 `git init` -> `git add .` -> `git commit` -> `git push` 로 올리셔도 됩니다.)*

### 2단계: Render에 연동하여 배포하기
1. [Render](https://render.com/) 웹사이트에 접속하여 GitHub 계정으로 회원가입 및 로그인을 합니다.
2. 우측 상단의 **`New +`** 버튼을 누르고 **`Static Site`**를 선택합니다.
3. 방금 전 1단계에서 만든 GitHub 레파지토리(`powernet-dashboard`)를 찾아 **`Connect`** 버튼을 누릅니다.
4. 아래 설정값들을 확인(또는 입력)합니다.
   * **Name:** `powernet-dashboard` (원하는 이름)
   * **Branch:** `main` (또는 `master`)
   * **Build Command:** (비워둡니다)
   * **Publish directory:** `./` (또는 비워둡니다)
5. 화면 아래의 **`Create Static Site`** 버튼을 누릅니다.

### 완료! 🎉
잠시 기다리면 Render에서 빌드 및 배포 과정을 거친 후, 왼쪽 상단에 접속 가능한 **고유 URL (예: `powernet-dashboard.onrender.com`)**을 제공해 줍니다. 
이 주소를 스마트폰으로 접속하거나 다른 팀원들에게 공유하시면 어디서든 라이브 대시보드를 보실 수 있습니다!
