import { localize, type Lang } from './i18n';

export const SITE = {
  title: 'Jaden.log',
  author: 'Jaden',
  slogan: '배운 것을 기록하고, 기록하며 다시 배웁니다',
  heroSub: '공부한 개념부터 직접 부딪혀 본 문제까지, 개발하며 알게 된 것들',
  description: '공부한 개념부터 직접 부딪혀 본 문제까지, 개발하며 알게 된 것들을 기록하는 개발 블로그',
  // 영어판 문구 (/en)
  en: {
    slogan: 'Write down what I learn, and learn again by writing',
    heroSub: 'From concepts I studied to problems I ran into, what I learn as a developer',
    description: 'A developer blog about what I learn, from concepts I studied to problems I ran into',
  },
  tistory: 'https://jaden-dev.tistory.com',
  github: 'https://github.com/jojaden',
  repo: 'https://github.com/jojaden/jaden-log', // 글 아래 'GitHub에서 고치기' 가 이 저장소의 글 파일을 연다
  perPage: 9,
};

// giscus 댓글 — GitHub Discussions(jojaden/jaden-log)의 Announcements 카테고리에 글별 스레드를 만든다
export const GISCUS = {
  repo: 'jojaden/jaden-log',
  repoId: 'R_kgDOVR7Xtg',
  category: 'Announcements',
  categoryId: 'DIC_kwDOVR7Xts4DJPFJ',
};

// 상단 메뉴 — 이름은 i18n 사전의 키, 경로는 한국어 기준 (localize 로 언어별 경로)
export const NAV = [
  { href: '/category', key: 'posts' },
  { href: '/tag', key: 'tags' },
] as const;

function topic(ko: string, en = ko, tags?: string[]) {
  return { ko, en, slug: en.toLowerCase().replaceAll(' ', '-'), tags };
}

export type Category = {
  name: string;
  slug: string; // 주소용 (/category/go)
  subSlugs: Record<string, string>; // 소분류 이름 → 주소용
  desc: string;
  subs: string[];
  topics?: Record<string, ReturnType<typeof topic>[]>;
  en: { desc: string; subs: Record<string, string> }; // 영어판 설명 · 소분류 이름
  tint: string; // 카드 타일 배경
  acc: string; // 카드 머리말 색
};

// 카테고리 — 메뉴·칩·푸터는 이 순서. 홈 주제 칸(Topics.astro)은 글 수 많은 순으로 크기를 정하고, 같은 수면 이 순서.
// 주제를 더하면 여기에만 추가하면 된다
export const CATEGORIES: Category[] = [
  {
    name: 'AI',
    slug: 'ai',
    subSlugs: { 'AI 도구 활용': 'tools', 'AI 단상': 'essay' },
    desc: 'Claude Code·Codex 같은 AI 도구를 직접 써 보고 만들어 본 기록, 그리고 AI로 배운다는 것에 대한 생각',
    subs: ['AI 도구 활용', 'AI 단상'],
    en: { desc: 'Notes from using and building with AI tools like Claude Code and Codex, and thoughts on learning with AI', subs: { 'AI 도구 활용': 'AI Tools', 'AI 단상': 'Essays' } },
    tint: 'rgba(191,90,242,.18)',
    acc: '#DA8FFF',
  },
  {
    name: 'Infra',
    slug: 'infra',
    subSlugs: { Kubernetes: 'kubernetes' },
    desc: '쿠버네티스 자원 설정과 온프레미스 설치에서 만난 문제를, 원인부터 직접 따라가 본 기록',
    subs: ['Kubernetes'],
    topics: {
      Kubernetes: [
        topic('리소스 관리', 'Resources', ['requests', 'limits']),
        topic('컨트롤 플레인', 'Control plane', ['kube-apiserver', 'etcd']),
        topic('이미지', 'Images', ['OCI image', 'imagePullPolicy']),
        topic('컨테이너 런타임', 'Container runtime', ['containerd', 'CRI', 'runc']),
      ],
    },
    en: { desc: 'Problems from Kubernetes resource settings and on-premise installs, traced back to the cause', subs: { Kubernetes: 'Kubernetes' } },
    tint: 'rgba(48,209,88,.16)',
    acc: '#30D158',
  },
  {
    name: 'Go',
    slug: 'go',
    subSlugs: { '개념 정리': 'concepts', '실전 · 트러블슈팅': 'troubleshooting' },
    desc: '슬라이스·인터페이스·context가 실제로 무엇을 들고 있는지, 그리고 실전에서 만난 타임아웃과 최적화 기록',
    subs: ['개념 정리', '실전 · 트러블슈팅'],
    topics: {
      '개념 정리': [
        topic('인터페이스', 'interfaces'), topic('슬라이스', 'slices'), topic('값 복사', 'value copying'),
        topic('에러 처리', 'error handling'), topic('context'), topic('고루틴', 'goroutines'),
        topic('Go 런타임', 'Go runtime'), topic('GC'), topic('sync.Pool'),
      ],
      '실전 · 트러블슈팅': [topic('성능 최적화', 'performance'), topic('HTTP 클라이언트', 'HTTP client'), topic('타임아웃', 'timeouts'), topic('동시성', 'concurrency')],
    },
    en: { desc: 'What slices, interfaces, and context really hold, plus timeouts and optimizations met in production', subs: { '개념 정리': 'Concepts', '실전 · 트러블슈팅': 'Troubleshooting' } },
    tint: 'rgba(100,210,255,.16)',
    acc: '#64D2FF',
  },
  {
    name: 'Database',
    slug: 'database',
    subSlugs: { '개념 정리': 'concepts', '실전 · 트러블슈팅': 'troubleshooting' },
    desc: '트랜잭션·락·정규화를 개념으로 정리하고, 인덱스와 다중 Pod 동시성을 실전에서 다시 보기',
    subs: ['개념 정리', '실전 · 트러블슈팅'],
    topics: {
      '개념 정리': [topic('트랜잭션', 'transactions'), topic('락', 'locking'), topic('정규화', 'normalization'), topic('ORM')],
      '실전 · 트러블슈팅': [topic('동시성', 'concurrency'), topic('인덱스', 'indexes'), topic('실행계획', 'query plans')],
    },
    en: { desc: 'Transactions, locks, and normalization as concepts, then indexes and multi-pod concurrency in practice', subs: { '개념 정리': 'Concepts', '실전 · 트러블슈팅': 'Troubleshooting' } },
    tint: 'rgba(255,159,10,.16)',
    acc: '#FFB340',
  },
  {
    name: 'CS',
    slug: 'cs',
    subSlugs: { Linux: 'linux', 네트워크: 'network', 스토리지: 'storage', 하드웨어: 'hardware' },
    desc: '리눅스가 프로세스를 격리하는 방식부터 네트워크 연결과 파일시스템의 동작까지 직접 실험한 기록',
    subs: ['Linux', '네트워크', '스토리지', '하드웨어'],
    topics: {
      Linux: [topic('namespace'), topic('cgroup')],
      네트워크: [topic('DNS'), topic('TCP'), topic('TLS'), topic('HTTP')],
      스토리지: [topic('overlayfs'), topic('pivot_root')],
    },
    en: { desc: 'Experiments with process isolation on Linux, network connections, and filesystems', subs: { Linux: 'Linux', 네트워크: 'Networking', 스토리지: 'Storage', 하드웨어: 'Hardware' } },
    tint: 'rgba(94,92,230,.18)',
    acc: '#7D7AFF',
  },
];

export const catOf = (name: string) => CATEGORIES.find((c) => c.name === name);
export function catHref(cat: string, sub?: string, lang: Lang = 'ko') {
  const c = catOf(cat);
  if (!c) return localize('/category', lang);
  return localize(sub ? `/category/${c.slug}/${c.subSlugs[sub] ?? encodeURIComponent(sub)}` : `/category/${c.slug}`, lang);
}
export const tagHref = (t: string, lang: Lang = 'ko') => localize(`/tag/${encodeURIComponent(t)}`, lang);

/** 언어별 표시 이름·설명 — 소분류는 한국어 이름이 키 */
export const subLabel = (cat: string, sub: string, lang: Lang) => (lang === 'en' ? catOf(cat)?.en.subs[sub] ?? sub : sub);
export const catDesc = (c: Category, lang: Lang) => (lang === 'en' ? c.en.desc : c.desc);
export const siteText = (lang: Lang) => (lang === 'en' ? { ...SITE, ...SITE.en } : SITE);
