// 시리즈 — 이어지는 글 묶음은 여기 한 곳에만 적는다. 글 페이지가 글 번호로 찾아 글 아래 영역에 그린다.
// 영어판이 없는 편은 영어 목록에서 저절로 빠진다
import type { Lang } from './i18n';

// id 가 없는 편은 아직 쓰지 않은 계획 편이다. 화면에는 나오지 않고, 그 편을 쓰면 id 를 채운다
type Part = { id?: string; label: Record<Lang, string> };
export type Series = { title: Record<Lang, string>; parts: Part[] };

export const SERIES: Series[] = [
  {
    title: { ko: 'DB 총정리 시리즈', en: 'DB series' },
    parts: [
      { id: '7', label: { ko: '낙관적 락 vs 비관적 락, 데드락', en: 'Optimistic vs pessimistic locking, deadlocks' } },
      { id: '9', label: { ko: '트랜잭션: ACID, 격리 수준, Redo/Undo', en: 'Transactions: ACID, isolation levels, Redo/Undo' } },
      { id: '10', label: { ko: '정규화·반정규화와 ORM vs 프로시저', en: 'Normalization, denormalization, ORM vs procedures' } },
      { id: '18', label: { ko: '회고: 인덱스와 실행계획', en: 'Retrospective: indexes and query plans' } },
    ],
  },
  {
    title: { ko: 'Go 기본 시리즈', en: 'Go fundamentals series' },
    parts: [
      { id: '11', label: { ko: '인터페이스와 메서드셋', en: 'Interfaces and method sets' } },
      { id: '12', label: { ko: '슬라이스·map·string 내부 구조', en: 'Inside slices, maps, and strings' } },
      { id: '13', label: { ko: 'defer·error·클로저', en: 'defer, errors, and closures' } },
      { id: '14', label: { ko: '임베딩과 Go의 객체지향', en: 'Embedding and object orientation in Go' } },
      { id: '15', label: { ko: 'context', en: 'context' } },
      { id: '20', label: { ko: '정리: 복사와 타입 시스템, 두 축', en: 'Wrap-up: copying and the type system' } },
    ],
  },
  {
    title: { ko: 'Go 런타임 시리즈', en: 'Go runtime series' },
    parts: [
      { id: '21', label: { ko: 'GMP·GOMAXPROCS와 컨테이너 CPU limit', en: 'GMP, GOMAXPROCS, and container CPU limits' } },
      { id: '22', label: { ko: 'GOMEMLIMIT·GOGC와 컨테이너 메모리 limit', en: 'GOMEMLIMIT, GOGC, and container memory limits' } },
      { id: '24', label: { ko: 'sync.Pool과 버퍼 재사용', en: 'sync.Pool and buffer reuse' } },
      { id: '25', label: { ko: '고루틴 누수와 pprof', en: 'Goroutine leaks and pprof' } },
    ],
  },
  {
    title: { ko: 'CS 기본기 시리즈', en: 'CS fundamentals series' },
    // 요청 하나가 지나가는 길의 아홉 정거장 (32편 마지막 그림)
    parts: [
      { id: '32', label: { ko: '주소 찾기: DNS 동작 원리', en: 'Finding the address: how DNS works' } },
      { id: '33', label: { ko: '연결하기: TCP · TLS', en: 'Connecting: TCP and TLS' } },
      { label: { ko: '요청 보내기: HTTP', en: 'Sending the request: HTTP' } },
      { label: { ko: '받기: I/O 다중화', en: 'Receiving: I/O multiplexing' } },
      { label: { ko: 'CPU에 올리기: 프로세스 · 스케줄링', en: 'Running on a CPU: processes and scheduling' } },
      { label: { ko: '메모리 쓰기: 가상 메모리', en: 'Using memory: virtual memory' } },
      { label: { ko: '함께 쓰기: 동기화 · 락', en: 'Sharing: locks and synchronization' } },
      { label: { ko: '데이터 찾기: 자료구조 · 저장장치', en: 'Finding the data: data structures and disks' } },
      { label: { ko: '터졌을 때: 시그널 · 진단', en: 'When it breaks: signals and debugging' } },
    ],
  },
  {
    title: { ko: '리눅스 컨테이너 기본기 시리즈', en: 'Linux container fundamentals series' },
    parts: [
      { id: '35', label: { ko: 'namespace와 PID 1', en: 'Namespaces and PID 1' } },
      { id: '36', label: { ko: 'cgroup: CPU · 메모리 한도가 적히는 자리', en: 'cgroups: where CPU and memory limits live' } },
      { id: '37', label: { ko: '이미지 레이어가 /가 되기까지: overlayfs · pivot_root', en: 'From image layers to /: overlayfs and pivot_root' } },
      { label: { ko: 'root인데 못 하는 것: capabilities · seccomp', en: 'What root cannot do: capabilities and seccomp' } },
      { label: { ko: '셸만으로 컨테이너 하나 만들기', en: 'Building a container from a shell' } },
    ],
  },
  {
    title: { ko: '쿠버네티스 구조 시리즈', en: 'Kubernetes architecture series' },
    parts: [
      { id: '34', label: { ko: '컨트롤 플레인: kubectl apply부터 파드까지', en: 'The control plane: from kubectl apply to a Pod' } },
      { label: { ko: 'etcd: quorum과 리더 선출', en: 'etcd: quorum and leader election' } },
      { id: '38', label: { ko: '컨테이너 런타임: kubelet · CRI · containerd · runc', en: 'Container runtimes: kubelet, CRI, containerd, runc' } },
      { id: '39', label: { ko: '이미지: OCI manifest · config · 레이어와 digest', en: 'Images: OCI manifests, configs, layers, and digests' } },
      { label: { ko: '쿠버네티스 늘리기: CRD · Operator · Admission Webhook', en: 'Extending Kubernetes: CRDs, Operators, admission webhooks' } },
    ],
  },
  {
    title: { ko: '쿠버네티스 워크로드 시리즈', en: 'Kubernetes workloads series' },
    parts: [
      { label: { ko: '워크로드 고르기: Deployment · StatefulSet · DaemonSet · Job', en: 'Choosing a workload: Deployment, StatefulSet, DaemonSet, Job' } },
      { label: { ko: '롤아웃과 설정 주입: ConfigMap 갱신이 늦는 이유', en: 'Rollouts and config: why ConfigMap updates lag' } },
      { id: '30', label: { ko: 'requests · limits: OOMKilled · Evicted는 누가 죽였나', en: 'requests and limits: who killed it, OOMKilled or Evicted' } },
      { label: { ko: '스케줄러: 필터 · 점수 · 바인딩', en: 'The scheduler: filter, score, bind' } },
      { label: { ko: '오토스케일링: HPA · VPA · Cluster Autoscaler', en: 'Autoscaling: HPA, VPA, Cluster Autoscaler' } },
      { label: { ko: '무중단 종료: SIGTERM · preStop · 엔드포인트 전파', en: 'Graceful shutdown: SIGTERM, preStop, endpoint propagation' } },
      { label: { ko: '노드 비우기: cordon · drain · PDB', en: 'Draining nodes: cordon, drain, PDB' } },
      { label: { ko: '패키징: Helm · Kustomize', en: 'Packaging: Helm and Kustomize' } },
    ],
  },
  {
    title: { ko: '리눅스 네트워크 기본기 시리즈', en: 'Linux networking fundamentals' },
    parts: [
      { id: '41', label: { ko: '파드의 eth0와 veth 쌍', en: 'Tracing a Pod\'s eth0 to its veth peer' } },
      { id: '44', label: { ko: '리눅스 브리지와 ARP·FDB', en: 'Linux bridges, ARP and the FDB' } },
      { id: '45', label: { ko: '서브넷과 라우팅·IP 포워딩', en: 'Subnets, routing and IP forwarding' } },
      { id: '50', label: { ko: '커널 패킷 경로와 Netfilter', en: 'Kernel packet paths and Netfilter' } },
      { label: { ko: '주소 변환과 conntrack', en: 'NAT and connection tracking' } },
      { id: '47', label: { ko: 'VXLAN 터널과 MTU', en: 'VXLAN tunnels and MTU' } },
    ],
  },
  {
    title: { ko: '쿠버네티스 네트워킹 시리즈', en: 'Kubernetes networking' },
    parts: [
      { id: '46', label: { ko: '파드 IP 할당과 CNI·IPAM', en: 'How CNI and IPAM assign Pod addresses' } },
      { id: '48', label: { ko: '같은 노드와 다른 노드의 파드 통신', en: 'Pod traffic within and across nodes' } },
      { label: { ko: 'ClusterIP와 EndpointSlice', en: 'ClusterIP and EndpointSlices' } },
      { label: { ko: 'kube-proxy와 iptables·IPVS·nftables', en: 'kube-proxy with iptables, IPVS and nftables' } },
      { label: { ko: 'CoreDNS와 서비스 탐색', en: 'Service discovery with CoreDNS' } },
      { label: { ko: '외부 요청 L4: NodePort·LoadBalancer·externalTrafficPolicy', en: 'External traffic at L4: NodePort, LoadBalancer and externalTrafficPolicy' } },
      { label: { ko: '외부 요청 L7: Ingress·Gateway API', en: 'External traffic at L7: Ingress and Gateway API' } },
      { label: { ko: '서비스 메시: 사이드카와 gRPC 트래픽 쏠림', en: 'Service mesh: sidecars and skewed gRPC traffic' } },
      { label: { ko: '서비스 메시 운영: 재시도·타임아웃·mTLS', en: 'Running a service mesh: retries, timeouts and mTLS' } },
    ],
  },
  {
    title: { ko: 'Calico와 클러스터 네트워크 시리즈', en: 'Calico and cluster networking' },
    parts: [
      { id: '49', label: { ko: 'Calico의 L3 라우팅과 Felix', en: 'Layer 3 routing and Felix' } },
      { label: { ko: 'BGP와 경로 전파', en: 'Distributing routes with BGP' } },
      { label: { ko: 'VXLAN·IP-in-IP·직접 라우팅', en: 'VXLAN, IP-in-IP and direct routing' } },
      { label: { ko: 'NetworkPolicy 적용 지점', en: 'Where NetworkPolicy takes effect' } },
    ],
  },
  {
    title: { ko: 'eBPF와 Cilium 시리즈', en: 'eBPF and Cilium' },
    parts: [
      { label: { ko: 'eBPF 프로그램과 검증기·맵', en: 'eBPF programs, the verifier and maps' } },
      { label: { ko: 'XDP와 TC에서 패킷 처리하기', en: 'Processing packets with XDP and TC' } },
      { label: { ko: 'Cilium의 파드 패킷 경로', en: 'Pod traffic through Cilium' } },
      { label: { ko: 'kube-proxy 대체와 소켓 부하 분산', en: 'Replacing kube-proxy and balancing at the socket' } },
      { label: { ko: 'Hubble로 정책 차단 찾기', en: 'Diagnosing policy drops with Hubble' } },
    ],
  },
  {
    title: { ko: '네트워크 성능과 커널 트레이싱 시리즈', en: 'Network performance and kernel tracing' },
    parts: [
      { label: { ko: '커널 수신 경로와 패킷 드롭', en: 'The kernel receive path and packet drops' } },
      { label: { ko: 'iptables와 Cilium의 서비스 성능 비교', en: 'Benchmarking Services with iptables and Cilium' } },
      { label: { ko: '송신이 느릴 때 커널은 어디서 시간을 쓰나', en: 'Where the kernel spends time when sends are slow' } },
      { label: { ko: 'softirq가 CPU를 먹는 이유', en: 'Why softirq eats CPU' } },
    ],
  },
  {
    title: { ko: '여러 Pod 동시성 시리즈', en: 'Multi-pod concurrency series' },
    parts: [
      { id: '3', label: { ko: 'CAS: 마감 경합을 SQL 한 문장으로', en: 'CAS: one SQL statement for the finish race' } },
      { id: '42', label: { ko: 'lease: 진행권을 잃은 Pod', en: 'Leases: the pod that lost its lease' } },
    ],
  },
];

/** 이 글이 속한 시리즈 */
export const seriesOf = (id: string) => SERIES.find((s) => s.parts.some((p) => p.id === id));
