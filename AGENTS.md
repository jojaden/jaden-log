# Jaden.log

## 영어판

한국어 글은 `src/content/posts/<id>.mdx`, 영어판은 `src/content/posts/en/<id>.mdx`(같은 번호)이고 주소는 `/en/<id>`다. 화면 문구는 `src/lib/i18n.ts` 사전 하나에 있다.

- 글을 옮기거나 새로 쓰면 영어판도 같이 쓴다. 기계 번역 말투가 아니라 같은 내용을 영어 문장으로 다시 쓴다. frontmatter 의 `category`·`subcategory` 는 한국어 값 그대로(분류 키), `tags` 는 영어로.
- 그림(SVG) 안 글자도 영어로 바꾼 그림을 따로 넣는다. 좁은 화면(폭 390)에서 글자가 칸을 넘지 않는지 확인한다.
- 글 안 링크는 같은 언어판으로(`/3` → `/en/3`). 영어판이 없는 글로는 링크하지 않는다.
- 표지는 영어판도 따로 고른다: `npm run cover -- en/<id>`.

## 시리즈

이어지는 글 묶음은 `src/lib/series.ts` 한 곳에만 적는다. 글 본문에 목록을 쓰지 않는다. 글 아래 영역에 저절로 그려지고, 영어판이 없는 편은 영어 목록에서 빠진다.

## 글을 커밋하기 전: 표지 고르기

표지는 홈 대표 글과 카드의 macOS 창에 들어가는 본문 블록(코드 · 출력 · `<Figure>`)이다. 고르는 규칙은 `src/lib/cover.ts`에 있다.
새로 쓰거나 옮긴 글을 커밋하기 전에 글마다 다음을 한다.

1. `npm run cover -- <글 id>`로 후보 목록을 본다.
2. 글의 핵심을 한눈에 보여 주는 블록이 분명하면 직접 지정한다: `npm run cover -- <글 id> <번호>`.
   - 좋은 표지: 코드와 바로 뒤의 실행 결과 한 쌍(뒤 창으로 함께 나온다), 또는 글의 주장을 그린 그림.
   - 홈의 작은 카드는 쌍 중 앞 창만 보여 준다. 앞 창이 명령 한 줄뿐이면 카드가 비어 보이니, 명령을 출력 창 첫 줄(`$ 명령`)로 합쳐 창 하나로 만들고 그 창을 지정한다.
3. 후보가 둘 이상 비슷하면 AskUserQuestion으로 후보(번호 · 종류 · 이름 · 첫 줄)를 보여 주고 사용자가 고른 번호로 지정한다.

완료 기준: 커밋에 들어가는 모든 글이 목록에서 `★ 지정한 표지`를 보이거나, "표지 후보가 없습니다"가 나온다.

## 배포

`main`에 푸시하는 것이 곧 배포다. Cloudflare Workers Builds가 저장소를 지켜보다가 `npm run build` 후 `wrangler deploy`를 돌린다(빌드 설정은 저장소가 아니라 Cloudflare 대시보드에 있다). 사용자가 배포하라고 할 때만 푸시한다.

1. `main`에 커밋한다. 먼저 로컬에서 `npm run build`가 통과해야 한다.
2. `git push origin main`.
3. 그 커밋의 `Workers Builds: jaden-log` 체크가 끝날 때까지 기다린다: `gh api repos/jojaden/jaden-log/commits/<sha>/check-runs --jq '.check_runs[] | .status + "/" + .conclusion'`.
4. 바뀐 페이지를 https://jaden-log.jhg7856.workers.dev 에서 `curl`로 열어 본다.

완료 기준: 체크가 `completed/success`이고, 바뀐 주소가 모두 200(또는 의도한 301)을 돌려준다.

- **`main`에서 바로 작업한다.** 브랜치·PR은 마지막 명령으로 `wrangler preview`를 돌리는데, 같은 커밋이 `main`에서는 배포돼도 이 Worker에서는 실패한다(PR #1, 2026-12-17. `wrangler.jsonc`에 `previews` 블록이 없는 `VIEWS` Durable Object 때문으로 보인다). 브랜치 체크가 빨간색이어도 코드가 깨졌다는 뜻이 아니다. 사용자가 PR을 주면 `main`을 그 브랜치로 fast-forward해서 푸시한다(`git merge --ff-only`).
- **주소를 바꾸거나 없애면** 같은 커밋에서 `public/_redirects`에 301을 넣는다. 사이트는 `workers.dev` 주소로 검색 엔진에 등록돼 있다.
- **빌드 로그**는 대시보드에만 있다. 로컬 wrangler 토큰은 Builds API에서 403을 받는다. 빌드가 실패하면 깨끗한 클론에서 재현하고(`npm ci && npm run build`), 사용자에게 로그 마지막 줄들을 붙여 달라고 한다.
- **배포는 푸시로만 한다.** 로컬 wrangler 토큰은 운영 Worker에 쓰기 권한이 있어서 `wrangler deploy`·`versions upload`·`preview`를 돌리면 실제 사이트가 바뀐다. 설정 확인은 `--dry-run`으로 한다.
