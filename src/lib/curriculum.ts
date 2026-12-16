export type Section = {
  id: string
  title: string
  summary: string
}

/** 目次の並び順はこの配列の順。記事側は frontmatter の section/order で紐づく */
export const SECTIONS: Section[] = [
  {
    id: 'start',
    title: 'はじめに',
    summary: '何をどの順で身につけるか。計算量の見積もり方',
  },
  {
    id: 'array',
    title: '配列・文字列',
    summary: 'Medium で最も出る土俵。Two Pointers と Sliding Window が主役',
  },
  {
    id: 'hashing',
    title: 'ハッシュテーブル',
    summary: 'O(1) 参照で二重ループを潰す。カウント・グルーピング',
  },
  {
    id: 'search',
    title: '二分探索',
    summary: '「条件を満たす限界」を探す道具。答えそのものを二分探索する型まで',
  },
  {
    id: 'stack',
    title: 'スタック・キュー',
    summary: '対応関係の処理と単調スタック',
  },
  {
    id: 'linkedlist',
    title: '連結リスト',
    summary: 'ポインタ付け替えと Slow/Fast',
  },
  {
    id: 'tree',
    title: '木・二分木',
    summary: 'DFS の帰りがけで部分木の情報を集める',
  },
  {
    id: 'graph',
    title: 'グラフ',
    summary: 'BFS/DFS、グリッド、トポロジカルソート、最短経路',
  },
  {
    id: 'heap',
    title: 'ヒープ',
    summary: 'Top-K と「常に最小/最大を取り出す」処理',
  },
  {
    id: 'backtracking',
    title: '再帰・バックトラック',
    summary: '選ぶ/選ばないの全探索を構造化する',
  },
  {
    id: 'dp',
    title: '動的計画法',
    summary: '状態と遷移式。Medium で出る型に絞る',
  },
  {
    id: 'advanced-array',
    title: '配列・区間（発展）',
    summary: '区間をまとめて動かす差分配列、イベントとして並べる走査、窓の最大値を O(N) で出す単調キュー',
  },
  {
    id: 'advanced-string',
    title: '文字列（発展）',
    summary: '接頭辞を共有する木と、ずれを再利用する文字列照合',
  },
  {
    id: 'advanced-structure',
    title: '区間クエリ構造',
    summary: '更新もできる累積和。BIT とセグメント木で「更新 O(log N)・区間取得 O(log N)」を作る',
  },
  {
    id: 'advanced-graph',
    title: 'グラフ（発展）',
    summary: '負の辺・全点間・辺コスト0/1の最短経路と、全体をつなぐ最小コストの木',
  },
  {
    id: 'advanced-dp',
    title: '動的計画法（発展）',
    summary: '二分探索で高速化する LIS、内側から埋める区間 DP、集合を整数で持つ bit DP',
  },
  {
    id: 'design',
    title: '設計問題',
    summary: '計算量の要求から、どのデータ構造を組み合わせるかを逆算する',
  },
]

export const sectionById = new Map(SECTIONS.map((s) => [s.id, s]))

export const LEVEL_TONE: Record<string, string> = {
  Easy: 'var(--ok)',
  Medium: 'var(--warn)',
  Hard: 'var(--danger)',
}

/** 学習段階。index / path ページの大きな区切りに使う */
export const LEVELS = [
  {
    id: '基礎',
    title: '基礎',
    summary: 'まずここ。ここに出てくる型を知らないと、発展編の記事は読んでも意味が取れない',
  },
  {
    id: '応用',
    title: '応用',
    summary: '基礎の型を2つ以上組み合わせる段階。Medium の上のほうがここで解けるようになる',
  },
  {
    id: '発展',
    title: '発展',
    summary: 'Hard 帯で問われる型。前提として必要な記事が必ずあるので、上から順に辿る',
  },
] as const

export type Level = (typeof LEVELS)[number]['id']

export const LEVEL_BADGE: Record<Level, { color: string; soft: string }> = {
  基礎: { color: 'var(--ok)', soft: 'var(--ok-soft)' },
  応用: { color: 'var(--warn)', soft: 'var(--warn-soft)' },
  発展: { color: 'var(--danger)', soft: 'var(--danger-soft)' },
}

/** 読み物のまとまり。/reading のグルーピングに使う */
export const READING_SECTIONS: Section[] = [
  {
    id: 'search',
    title: '検索とランキング',
    summary: '大量の文書から「関係あるものを、良い順に」返すまでに何が起きているか',
  },
  {
    id: 'data',
    title: 'データ構造とストレージ',
    summary: '「無い」を速く言う仕組み、置き場所の決め方、そしてデータベースの索引',
  },
  {
    id: 'distributed',
    title: '分散システム',
    summary: '複数のノードで1つの答えを決める方法と、失敗したときの後始末',
  },
  {
    id: 'performance',
    title: '性能とデータ基盤',
    summary: '速さを勘で語らないための法則と、大量データを流して処理する枠組み',
  },
  {
    id: 'web',
    title: 'ウェブの現実',
    summary: 'ブラウザの中で起きている差分計算と、避けて通れない security の型',
  },
  {
    id: 'lake',
    title: 'データレイクの中身',
    summary: 'オブジェクトストレージに置いたファイルの山を、表として読み書きするための層。置き場所、ファイル形式、カタログと計算エンジン、そして Iceberg・Delta Lake・Hudi が行の更新とタイムトラベルを実現する仕組み',
  },
  {
    id: 'compute',
    title: '大量データの計算エンジン',
    summary: 'データレイクの上で計算する側の中身。Hadoop、Spark、Flink と Beam、Trino と BigQuery、Dataproc などのマネージドサービスを系譜から読み、どのエンジンにも共通する分割・shuffle・結合・障害耐性の仕組みを整理する',
  },
  {
    id: 'schema',
    title: 'テーブルの形',
    summary: '同じデータでも、表にどう載せるかで速い操作・遅い操作・DB が守ってくれる約束が変わる。木を載せる 4 つの方式、縦持ちと横持ち、継承とポリモーフィック関連、時間とともに変わる値の残し方など、名前のついた設計の型を実測とともに比べる',
  },
  {
    id: 'dwh',
    title: '分析のためのデータの形',
    summary: '1 件を速く正しく扱う業務の表と、大量の行をまとめて集計する分析の表は、求められる性質が違う。行指向と列指向、OLTP と OLAP から始め、粒度、層の分け方、ファクトとディメンション、スタースキーマとその仲間、顧客分析の定番の集計までを、実際に動かして確かめる',
  },
  {
    id: 'code',
    title: 'コードの組み立て方',
    summary: 'データの形の次は、ロジックの形。依存の向き（レイヤード・ヘキサゴナル・クリーン）、計算と入出力の分け方、状態を型で表すこと、失敗を戻り値で運ぶ Railway Oriented Programming、DDD の戦術と戦略、CQRS と Event Sourcing を、TypeScript のコードとコンパイラの実際の出力で確かめる',
  },
]

export const readingSectionById = new Map(READING_SECTIONS.map((s) => [s.id, s]))

/**
 * 作って学ぶトラック。/build のグルーピングに使う。
 * 並び順がそのまま推奨の着手順で、後ろのトラックは前のトラックの成果物を土台にする。
 */
export type Track = Section & {
  /** トラックを終えたときに手元に残るもの */
  outcome: string
}

export const BUILD_TRACKS: Track[] = [
  {
    id: 'hardware',
    title: '論理回路からコンピュータへ',
    summary: 'NAND ひとつだけを出発点にして、加算器・ALU・レジスタ・RAM を作り、最後に CPU として動かす',
    outcome: '自分で組んだ CPU の上で、自分で書いた機械語が走る',
  },
  {
    id: 'toolchain',
    title: 'アセンブラからコンパイラへ',
    summary: '機械語を人が書ける形にし、スタックマシンを挟み、最後に高級言語を CPU まで落とす',
    outcome: '自作言語で書いたプログラムが、自作 CPU の上で動く',
  },
  {
    id: 'nes',
    title: 'NES エミュレータ',
    summary: '実在するハードウェアを相手にする。6502 の命令、バスとメモリマップ、PPU による描画',
    outcome: '市販のカートリッジ ROM が画面に出て、コントローラで操作できる',
  },
]

export const trackById = new Map(BUILD_TRACKS.map((t) => [t.id, t]))

/** AI 区画のトラック。数学を先に置くが、歴史トラックから読み始めて必要なときに戻ってもよい */
export const AI_TRACKS: Section[] = [
  {
    id: 'math',
    title: 'AI のための数学',
    summary: 'ベクトル、行列、微分、勾配、確率、統計。数式を覚えるより先に、スライダーを動かして形で掴む',
  },
  {
    id: 'history',
    title: 'AI の仕組みと歴史',
    summary: 'パーセプトロンから Transformer、強化学習、推論時スケーリング、拡散モデルまで。流行りの使い方ではなく、元になった論文の考え方を順にたどる',
  },
]

export const aiTrackById = new Map(AI_TRACKS.map((t) => [t.id, t]))

/**
 * 低レイヤの読み物の章。/lowlevel のグルーピングに使う。
 * 並び順がそのまま読む順で、後ろの章は前の章の用語を説明なしに使う。
 */
export const LOWLEVEL_CHAPTERS: Section[] = [
  {
    id: 'repr',
    title: '第1章　数と、その表し方',
    summary: 'すべての出発点。ビット、2 の補数、バイト順、浮動小数点。ここを曖昧にしたまま上に進むと、後で必ず戻ってくることになる',
  },
  {
    id: 'cpu',
    title: '第2章　命令を実行する機械',
    summary: 'CPU が 1 命令を実行するまでに何をしているか。命令セットという約束、x86 と ARM、そして現代の CPU が裏でやっている大掛かりな仕掛け',
  },
  {
    id: 'memory',
    title: '第3章　記憶の階層',
    summary: 'メモリは 1 種類ではない。速さと容量のどうしようもない trade-off と、その間を埋めるキャッシュ',
  },
  {
    id: 'vm',
    title: '第4章　アドレスの嘘',
    summary: 'プログラムが見ているアドレスは実在しない。仮想メモリ、ページング、MMU、そしてセグメンテーションフォールト',
  },
  {
    id: 'linking',
    title: '第5章　プログラムが動き出すまで',
    summary: 'ソースコードが実行可能ファイルになり、メモリに載り、最初の命令に到達するまでの全工程',
  },
  {
    id: 'process',
    title: '第6章　走っているものたち',
    summary: 'プロセスとスレッドの違い、切り替えのコスト、誰がいつ CPU を取り上げるのか',
  },
  {
    id: 'kernel',
    title: '第7章　カーネルとの境界',
    summary: 'ユーザ空間から外の世界に触るための唯一の窓口。システムコール、ファイルディスクリプタ、入出力',
  },
  {
    id: 'storage',
    title: '第8章　データを残す',
    summary: '電源が落ちても消えないように書くということ。ファイルシステムの中身、write と fsync の間にある溝、クラッシュからの回復、そして SSD の中で起きていること',
  },
  {
    id: 'radio',
    title: '第9章　回線と電波',
    summary: 'ビットはどうやって空気と線を渡るのか。周波数と帯域幅とシャノンの限界、日本の電波の割り当て、Wi-Fi の規格上の速度と実際の速度、Bluetooth と BLE、4G と 5G と SMS、光回線と同軸ケーブル、そして AirDrop と Quick Share が近くの端末とファイルをやりとりする仕組み',
  },
  {
    id: 'link',
    title: '第10章　箱と線をつなぐ',
    summary: '届いたフレームとパケットを、どの箱がどこへ送るのか。スイッチと MAC アドレスの学習、VLAN、ルーターと経路表、インターネットをつなぐ BGP、IPv6 と日本の接続方式（PPPoE・IPoE・MAP-E）、そしてクラウドのネットワーク製品が物理の何を置き換えたものか',
  },
  {
    id: 'network',
    title: '第11章　ネットワークの下',
    summary: 'connect と send の裏で、カーネルが何を引き受けているか。TCP の接続の一生、速度の決まり方、パケットが NIC からアプリに届くまで、そして 2 本のソケットをつなぐ中継（socat）',
  },
  {
    id: 'dns',
    title: '第12章　名前を引く',
    summary: 'ほぼすべての通信は、名前を引くところから始まる。ゾーンと委任、メッセージの形、レコードの種類、アプリの中の名前解決、キャッシュと TTL、偽の答えと盗み見への対策、DNS が原因で起きる障害、そして消し忘れた CNAME や NS 委任が名前を他人に明け渡すダングリング DNS',
  },
  {
    id: 'rpc',
    title: '第13章　サービス同士が話す',
    summary: 'サーバ同士の通信は、TCP と名前解決の上にさらに何層も積まれている。HTTP/2 のフレーム、QUIC と HTTP/3、Protocol Buffers の形と表現の幅、gRPC の枠とエラー、コードの生成とスキーマの配り方、本番で動かすときに起きること、そして接続と要求を振り分けるロードバランサ',
  },
  {
    id: 'realtime',
    title: '第14章　リアルタイムに届ける',
    summary: '要求に応答を返すだけでは足りない通信がある。サーバから押す手段、閉じたアプリに届ける Web Push と FCM、細い回線の上の pub/sub、HTTP 以外で使う QUIC、NAT を越えて端末同士を繋ぐ方法と WebRTC、ゲームの状態同期、同時に書いた変更を合わせる OT と CRDT、そして差分だけを送る同期',
  },
  {
    id: 'db',
    title: '第15章　データベースの中身',
    summary: 'ここまでの部品で、データベースは組み上がっている。ページとバッファプール、プライマリとセカンダリの索引、文字列の比べ方、WAL と MVCC、ロックの実体、実行計画と統計、結合のやり方、メモリに収まらないときの逃がし方、ベクトル化と組み込み型、列の形のまま渡す Apache Arrow、接続とプロトコル、レプリケーション、動いている表の変え方、バックアップと時点復旧、ファイル 1 つの SQLite と WAL を外へ送る複製、計算とストレージの分離、手で分けるシャーディング、そしてそれを内側に取り込んだ NewSQL',
  },
  {
    id: 'handoff',
    title: '第16章　仕事を確実に渡す',
    summary: 'ネットワークは失敗し、相手は落ち、同じ要求は二度届く。リトライと冪等性キーと期限、キューの中のログとオフセットと可視性タイムアウト、データベースをそのままキューにする方法、そして条件付き書き込みとリースで「1 人だけが動く」を作る方法',
  },
  {
    id: 'browser',
    title: '第17章　ブラウザの中身',
    summary: 'ブラウザは、ここまでの部品をすべて使う大きなプログラム。URL を打ってから最初のバイトが届くまで、プロセスの分け方、HTML の構文解析、レンダリングパイプラインと合成、イベントループ、JavaScript エンジン、Web Vitals が測っているもの、そしてそれを DevTools の Performance・Network・Memory パネルで突き止める方法',
  },
  {
    id: 'graphics',
    title: '第18章　ブラウザで描く',
    summary: 'DOM の外で、自分で画面を描く手段。保持モードと即時モードの違い、Canvas 2D と OffscreenCanvas、WebGL のシェーダと状態機械、WebGPU のパイプラインとコンピュート、DOM を canvas に描き込む HTML-in-Canvas、そして動画のフレームを描く WebCodecs',
  },
  {
    id: 'websec',
    title: '第19章　ブラウザの境界',
    summary: 'ブラウザは、互いに信用しない多数のサイトのコードを 1 つのプログラムで動かしている。オリジンとサイトの違い、クロスオリジンで許されることと許されないこと、CORS、ファーストパーティとサードパーティの Cookie、Safari の ITP をはじめとするブラウザごとの扱いの違い、ブラウザが送る文脈のヘッダ、守るためのレスポンスヘッダ、クロスオリジン分離、それらが一度に掛かる iframe、他人の応答を配りうる CDN と HTTP キャッシュ、そしてフロントと API をどこに置くか',
  },
  {
    id: 'crypto',
    title: '第20章　秘密を守る道具',
    summary: '暗号は 1 つの技術ではなく、守るものの違う部品の組み合わせ。ハッシュと MAC、共通鍵暗号と AEAD、公開鍵暗号と鍵交換、デジタル署名、乱数と鍵の管理、ハッシュに混ぜるソルト・ペッパー・HMAC の鍵の使い分け。何を保証し、何を保証しないのかを部品ごとに分け、最後に量子コンピュータがどの部品を破るのか、ビットコインの所有権にどう響くのかを見る',
  },
  {
    id: 'tls',
    title: '第21章　相手を確かめて話す',
    summary: '暗号の部品を組み合わせて、見知らぬ相手と安全に話す。証明書の中身、PKI と信頼の連鎖、証明書の発行と失効、信頼する一覧が OS・言語・コンテナへ配られる経路、TLS 1.3 のハンドシェイク、TLS をどこで終えるかと mTLS、暗号化しても長さが漏れる圧縮、そして別の信頼の置き方をとる SSH',
  },
  {
    id: 'atop',
    title: '第22章　SSH と TLS の上に載るもの',
    summary: 'SSH と TLS は、それだけで使われることは少なく、別のプロトコルの下に敷かれる。最初から包むか途中で切り替えるか、SFTP と SCP、FTP と FTPS、SSH のトンネルと Git、データベースの TLS、TLS で作る VPN、外向きの接続だけで内側に届ける逆向きのトンネル、無線の認証や時刻合わせの裏方、利用者が信頼させた CA で TLS を途中で開ける道具、JMAP over WebSocket や DNS over HTTPS のような「〜 over 〜」を運び手ごとに並べた見取り図、そしてプロトコル同士が混線する攻撃と選び方',
  },
  {
    id: 'identity',
    title: '第23章　誰なのか、何をしてよいのか',
    summary: '認証と認可は別の問い。パスワードと多要素認証とパスキー、SMS とプッシュ通知の多要素が破られる経路、セッションと Cookie、JWT の中身、OAuth 2.0 が本当に決めていること、その上に認証を載せた OpenID Connect、先に何を誰に登録しておくのか、トークンの検証と縛り方、認可の設計',
  },
  {
    id: 'sso',
    title: '第24章　ログインをまとめる',
    summary: '1 回のログインで多数のサービスを使う仕組みと、それを自分で運ぶということ。SAML と OIDC の SSO、アカウントの配布と連携、IdP の種類と選び方（マネージド、SaaS、セルフホスト）、IdP を自分で動かすということ、API キーの作り方、人ではなく機械の ID、AI エージェントに権限を渡す MCP の認可、部品を組み合わせた構成の型、プロダクトをまたいで利用者として API を呼ぶ方式、そして部品が絡み合って起きた障害',
  },
  {
    id: 'mail',
    title: '第25章　メールが届くまで',
    summary: 'メールは、ここまでの部品をすべて使う、最も古く最も継ぎ足された仕組み。エンベロープとヘッダの違い、@ の左側を決めるのは誰か（サブアドレスと正規化）、SMTP の会話、MX と配送の経路、メッセージの形式、経路の暗号化（STARTTLS・MTA-STS・DANE）、差出人を確かめる SPF・DKIM・DMARC、中身の暗号化と署名、メールボックスを読む IMAP と OAuth、そしてアプリから確実に届かせる運用',
  },
  {
    id: 'ffi',
    title: '第26章　言語の壁を越える',
    summary: '別の言語で書かれたコードを、同じプロセスの中で呼ぶということ。C ABI、FFI が招くクラッシュ、そしてその答えとして使われ始めた WebAssembly',
  },
  {
    id: 'around',
    title: '第27章　その下と、その横',
    summary: '電源投入から OS が立ち上がるまで、時計、デバッガ。そして、その OS ごと、あるいは OS の一部だけを切り出して動かす仮想化とコンテナの原理',
  },
  {
    id: 'ship',
    title: '第28章　手元から本番へ',
    summary: '書いたプログラムを、別のマシンで同じように動かすということ。コンテナイメージの中身、Dockerfile と Buildpacks、CPU アーキテクチャの違い、資源の制限、そして権限の絞り方',
  },
  {
    id: 'cloud',
    title: '第29章　大量に動かし続ける',
    summary: 'コンテナを何百台ものマシンに配り、宣言したとおりの状態を保ち続ける仕組み。調整ループ、Pod、スケジューリング、Service とサービスメッシュ、無停止の入れ替え、状態を持つもの、Operator、自動の増減',
  },
  {
    id: 'observe',
    title: '第30章　観測する',
    summary: '本番で動いているものを、止めずに外から見る。カーネルに小さなプログラムを差し込む eBPF、アプリケーションの中から見る OpenTelemetry、コードを書き換えずに計装を差し込む仕組み、手元で測る道具、パーセンタイルを小さく集める分布の近似、そして CPU 使用率・ロードアベレージ・メモリ・プロファイルの読み方',
  },
  {
    id: 'assure',
    title: '第31章　守りが効き続けているか',
    summary: '守りは作った時点で正しくても、動かしている間にずれていく。脅威モデリングと OWASP・CIS の基準、コードを読んで見つける SAST と SCA、動いているものと設定を確かめる DAST・IaC 検査・CSPM、シークレットの漏れ道、作ってから配るまでの改ざんを防ぐ SLSA・SBOM・署名、テナントの境界、ファイルの受け取りと返却に潜む攻撃、監査ログ・SIEM・継続的統制モニタリング・SOC 2 で証跡に残すこと、それを ISMS と ISO/IEC 27001 の仕組みとして回し続けること、そして SOC 1・プライバシーマーク・PCI DSS・FedRAMP など取引先から求められる認証と報告書の見取り図まで',
  },
  {
    id: 'law',
    title: '第32章　作るものと法律',
    summary: '何を守り、誰に何を知らせ、どこまで触ってよいのかは、技術ではなく法律が決めていることが多い。個人情報保護法の定義の階層と GDPR、ハッシュにしても残る識別性と仮名化・匿名化、第三者提供と委託と越境移転、タグが外へ送るものと外部送信規律・Cookie 同意、本人からの開示と削除の請求、漏えいしたときの報告、不正アクセスとスクレイピングの線、ゲーム内通貨の払戻しとガチャと最終確認画面、コードの著作権と OSS ライセンスと生成 AI、そして営業秘密と転職時の持ち出しと秘密保持契約',
  },
  {
    id: 'tune',
    title: '第33章　計測して速くする',
    summary: '遅い Web アプリケーションを、決められた時間の中で速くする。性能改善の競技 ISUCON の過去問と上位チームの記録を題材に、何を目的に測るか、負荷をかける側の振る舞い、アクセスログ・スロークエリ・プロファイルの読み方と結び付け方、インデックスと N+1、データベースとの往復、アプリケーション内のキャッシュと許される古さ、HTTP とプロキシ、書き込みをまとめることと先に計算すること、ロックと外部の待ち、台数の使い方、アプリケーションの CPU、仕様に合わせた調整、そして終わらせ方まで',
  },
]

export const chapterById = new Map(LOWLEVEL_CHAPTERS.map((c) => [c.id, c]))
