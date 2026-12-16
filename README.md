# Pattern Lab

型・仕組み・実装を繋ぎ直すための学習サイト。5 つの区画に分かれている。

| 区画 | URL | 中身 |
| --- | --- | --- |
| アルゴリズム | `/algorithms/` | LeetCode を「型」で落とす。ステップ実行つき |
| システム設計 | `/system-design/` | 大きな仕組みを中身まで降りて読む（`/reading/`） |
| 低レイヤ | `/lowlevel/` | CPU からシステムコール、ストレージ、回線と電波（Wi-Fi・Bluetooth・4G/5G・光回線・AirDrop）、スイッチとルーター（VLAN・BGP・IPv6 と IPoE・クラウドのネットワーク）、ネットワーク（ソケットの中継まで）、DNS、サービス間通信（HTTP/2・HTTP/3・gRPC・ロードバランサ）、リアルタイム通信（WebSocket・Web Push と FCM・MQTT・QUIC・NAT 越え・WebRTC・ゲームの同期・CRDT・差分同期）、DB（ロック・実行計画・結合・レプリケーション・バックアップ・SQLite・シャーディングまで）、仕事を確実に渡す（リトライと冪等性・キュー・DB をキューに・リースとフェンシング）、ブラウザ（DevTools の読み方まで）、ブラウザで描く（Canvas・WebGL・WebGPU・HTML-in-Canvas・WebCodecs）、ブラウザの境界（Cookie・CORS・ヘッダ・iframe・CDN とキャッシュ）、暗号（量子コンピュータとビットコインまで）・TLS（トラストストアの配られ方まで）・圧縮・SSH・その上に載るプロトコル（SFTP・FTPS・SSH のトンネル・DB の TLS・TLS の VPN・EAP-TLS・NTS・「〜 over 〜」の見取り図）・認証認可・SSO、メール、FFI と Wasm、コンテナ、クラウドネイティブ、観測（CPU 使用率・ロードアベレージ・メモリ・プロファイルの読み方）、守りの継続的な検証（SAST・SCA・CSPM・サプライチェーン・テナント分離・証跡・ISMS・認証と報告書の見取り図）、作るものと法律（個人情報保護法・GDPR・外部送信規律・漏えい報告・不正アクセス・資金決済法・OSS ライセンスと生成 AI・営業秘密と秘密保持契約）、計測して速くする（ISUCON の過去問から：ログとプロファイルの読み方・インデックスと N+1・キャッシュと許される古さ・書き込みのまとめ・台数の使い方）まで 33 章（283 回） |
| AI | `/ai/` | ニューラルネットワークから Transformer、強化学習、推論時スケーリング、拡散モデル、GPU、フィジカル AI までを元の論文の順にたどる歴史トラック（13 回）と、ベクトル・行列・微分・勾配・確率・統計をスライダーで動かす数学トラック（8 回） |
| 作る | `/build/` | NAND から CPU、言語、NES エミュレータまで 3 トラック |

トップ (`/`) はポータルで、区画の一覧と目的別の入口を出す。
区画の定義は `src/lib/nav.ts` の `AREAS` に集約してあり、
ここに 1 つ足せばヘッダー・サブナビ・ポータルが同時に追従する。

- 記事: Astro Content Collections（MDX）
- ステップ実行: React コンポーネント（Astro islands、`client:visible` で遅延読み込み）
- スタイル: Tailwind CSS v4 + CSS 変数（ライト / ダーク切替）
- 配信: GitHub Pages（GitHub Actions からデプロイ）

## 開発

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ に静的出力
npm run preview
```

## ディレクトリ構成

```
src/
  content/articles/*.mdx      記事。frontmatter で章立てと問題リストを持つ
  content.config.ts           記事の frontmatter スキーマ
  lib/curriculum.ts           セクション（章）の定義と並び順
  layouts/
    BaseLayout.astro          ヘッダー・フッター・テーマ切替
    ArticleLayout.astro       記事の枠、目次、前後リンク
  pages/
    index.astro               トップ（カリキュラム一覧）
    articles/[...slug].astro  記事ページ
  components/
    Callout.astro             補足ボックス
    ProblemTable.astro        記事冒頭の LeetCode 問題リスト
    sim/
      core/
        types.ts              Frame 型（1ステップ分の状態）
        useStepper.ts         再生位置の管理
        SimShell.tsx          ステップ実行の枠（操作UI・コード・変数表示）
        CodePanel.tsx         行ハイライト付きコード表示
        Controls.tsx          入力欄・プリセットボタン
      views/
        ArrayView.tsx         配列 + ポインタ
        GridView.tsx          二次元グリッド
        GraphView.tsx         ノードとエッジ（SVG）
        Legend.tsx / style.ts セルの状態と色の対応
      problems/*.tsx          問題ごとのステップ実行
```

## 記事を追加する

`src/content/articles/<slug>.mdx` を作る。

```mdx
---
title: 記事タイトル
description: 一行の説明
section: array            # lib/curriculum.ts の Section id
order: 3                  # セクション内の並び順
status: published         # published | planned
requires:
  - two-pointers          # 先に読んでほしい記事の slug
problems:
  - name: 3Sum
    url: https://leetcode.com/problems/3sum/
    level: Medium         # Easy | Medium | Hard
    importance: 高        # 高 | 中 | 低
    technique: ソート + 逆方向
---

import Callout from '../../components/Callout.astro'
import ThreeSum from '../../components/sim/problems/ThreeSum'

## 見出し

<ThreeSum client:visible />
```

`status: planned` にすると、トップに「準備中」バッジが付き、記事上部に注記が出る。

## 作って学ぶ（build）を追加する

`src/content/build/<slug>.mdx` を作る。記事とは別コレクションで、トラック（`lib/curriculum.ts` の
`BUILD_TRACKS`）ごとに 1 回ずつ積み上げる形になっている。

```mdx
---
title: 回のタイトル
description: 一行の説明
track: hardware           # lib/curriculum.ts の Track id
order: 4                  # トラック内の回の番号
status: published         # published | planned
goal: この回を終えたときに動くようになっているもの
requires:
  - hw-03-bus             # 先にやっておく回の slug
basedOn:
  - kind: math            # article | math | reading
    slug: bit-tricks
    why: ここで何が効いているのか
---
```

`status: planned` の回はページを生成せず、`/build/` に予定として並ぶだけになる。
`requires` / `basedOn` に存在しない slug を書くとビルドが止まる。

## ステップ実行を追加する

各問題は「アルゴリズムを実行しながら1手ごとに `Frame` を積む」トレース関数と、
その `Frame` を描画するコンポーネントの組で作る。

```tsx
import { SimShell } from '../core/SimShell'
import { ArrayView } from '../views/ArrayView'
import type { Cell, Frame, Pointer } from '../core/types'

const CODE = `def solve(nums):
    ...`                      // 表示するコード。行番号は Frame.line と対応させる

type View = { cells: Cell[]; pointers: Pointer[] }

function trace(nums: number[]): Frame<View>[] {
  const frames: Frame<View>[] = []
  // アルゴリズムを実際に動かし、要所で frames.push({ line, note, vars, view }) する
  return frames
}

export default function MyProblem() {
  const frames = useMemo(() => trace(nums), [nums])
  return (
    <SimShell title="..." code={CODE} frames={frames} controls={...} legend={...}>
      {(f) => <ArrayView cells={f.view.cells} pointers={f.view.pointers} />}
    </SimShell>
  )
}
```

`Frame` のフィールド。

| フィールド | 用途 |
| --- | --- |
| `line` | ハイライトするコードの行番号（1-indexed）。配列で複数行 |
| `note` | その手で何をしたかの説明 |
| `vars` | 右側に並べる変数の値 |
| `view` | 描画に必要な問題固有のデータ |

**コードの行番号と `line` の対応がずれやすい**ので、追加後は必ず全ステップを目視で確認する。

`Cell.state` は `idle` / `active` / `window` / `good` / `bad` / `dim` の6種。
色の対応は `views/style.ts` にある。

## GitHub Pages へのデプロイ

`.github/workflows/deploy.yml` が `main` への push で走る。
リポジトリの Settings → Pages で **Source を「GitHub Actions」** にすると有効になる。

- **private リポジトリで Pages を公開するには GitHub Pro 以上が必要**。
  無料プランの場合はリポジトリを public にする
- 公開 URL は `https://<user>.github.io/<repo>/`
- サブパス配信のため、`astro.config.mjs` の `REPO` をリポジトリ名に合わせる
  （ローカル開発時は `base: '/'`、Actions 実行時のみ `/<repo>` になる）
