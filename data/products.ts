import type { ChairTypeId } from "./chairTypes";

export type PriceBand =
  | "〜¥15,000"
  | "¥15,000〜¥30,000"
  | "¥30,000〜¥60,000"
  | "¥60,000〜¥100,000"
  | "¥100,000〜";

export interface ProductSpec {
  seatHeight?: string;
  dimensions?: string;
  weight?: string;
  weightCapacity?: string;
  reclining?: string;
  material?: string;
  power?: string;
  warranty?: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  chairType: ChairTypeId;
  blurb: string; // original written description (not from manufacturer)
  pros: string[];
  cons: string[];
  specs: ProductSpec;
  priceBand: PriceBand;
  imageUrl: string;
  amazonUrl: string;
  rakutenUrl: string;
}

export const PRODUCTS: Product[] = [
  // ── リフトチェア ──────────────────────────────────────
  {
    id: "lift-01",
    name: "電動立ち上がり補助リクライニングソファ LS-100",
    brand: "フランスベッド",
    chairType: "lift-recliner",
    blurb:
      "フランスベッドが長年の介護現場の声をもとに開発した定番リフトチェア。背もたれのリクライニングと座面の前傾が独立して動き、使う方の体格・筋力に合わせた細かな調整が可能です。大きなリモコンは指先の力が弱い方でも操作しやすいよう設計されています。",
    pros: [
      "座面前傾・背もたれリクライニングを独立操作できる",
      "大きくて押しやすいリモコンボタン",
      "全体的にコンパクトで和室にも置きやすい",
      "日本のメーカーによる充実したアフターサービス",
    ],
    cons: [
      "フルフラットにはならないため就寝目的には向かない",
      "電源コードの配線を事前に計画する必要がある",
    ],
    specs: {
      seatHeight: "44cm",
      dimensions: "W70 × D78〜100 × H95cm（リクライニング時：奥行110cm）",
      weight: "28kg",
      weightCapacity: "100kg",
      reclining: "背もたれ：最大120°、座面前傾15°",
      material: "PVCレザー（防水）",
      power: "AC100V",
      warranty: "1年間",
    },
    priceBand: "¥60,000〜¥100,000",
    imageUrl: "/images/lift-01.jpg",
    amazonUrl: "https://www.amazon.co.jp/dp/PLACEHOLDER_LS100",
    rakutenUrl: "https://search.rakuten.co.jp/search/mall/LS-100+立ち上がり補助/",
  },
  {
    id: "lift-02",
    name: "パワーリフトチェア PL-200（ファブリック仕様）",
    brand: "タイムケア",
    chairType: "lift-recliner",
    blurb:
      "ふんわりとしたファブリック素材でリビングになじみやすいリフトチェア。本体色はベージュ・グレーの2色展開で、介護感を出さずにインテリアに溶け込みます。座面奥行きが深く、体格の大きな方でもゆったり座れる設計です。",
    pros: [
      "インテリアになじむデザインで介護感が少ない",
      "座面奥行きが深くゆったり使える",
      "折りたたみ式ひじ掛けで介助時の乗り降りをサポート",
    ],
    cons: [
      "ファブリック素材のため汚れが付きやすい",
      "本体重量が重く移動が大変",
    ],
    specs: {
      seatHeight: "46cm",
      dimensions: "W75 × D85〜115 × H98cm",
      weight: "32kg",
      weightCapacity: "110kg",
      reclining: "背もたれ：最大130°",
      material: "ポリエステルファブリック",
      power: "AC100V",
      warranty: "1年間",
    },
    priceBand: "¥60,000〜¥100,000",
    imageUrl: "/images/lift-02.jpg",
    amazonUrl: "https://www.amazon.co.jp/dp/PLACEHOLDER_PL200",
    rakutenUrl: "https://search.rakuten.co.jp/search/mall/パワーリフトチェア+PL-200/",
  },

  // ── ハイシート椅子 ──────────────────────────────────────
  {
    id: "high-01",
    name: "木製ハイバックチェア 肘付き HC-50",
    brand: "カリモク",
    chairType: "high-seat-armchair",
    blurb:
      "国内老舗家具メーカー・カリモクらしい丁寧な木工と上質なウレタンクッションを組み合わせたハイバックチェア。座面高は48cmと立ち座りしやすく、背もたれは腰から首まで全体を支える設計。落ち着いた木目が和室・洋室どちらにも合います。",
    pros: [
      "国内製造で品質が安定している",
      "背もたれが高く腰から首まで全体をサポート",
      "ウレタンクッションが体にやさしくフィット",
    ],
    cons: [
      "価格が高め",
      "電動機能はないため補助が必要な方には物足りない場合も",
    ],
    specs: {
      seatHeight: "48cm",
      dimensions: "W60 × D62 × H106cm",
      weight: "12kg",
      weightCapacity: "100kg",
      material: "天然木（オーク）、ウレタンフォーム",
    },
    priceBand: "¥30,000〜¥60,000",
    imageUrl: "/images/high-01.jpg",
    amazonUrl: "https://www.amazon.co.jp/dp/PLACEHOLDER_HC50",
    rakutenUrl: "https://search.rakuten.co.jp/search/mall/カリモク+ハイバックチェア/",
  },
  {
    id: "high-02",
    name: "軽量コンパクト肘付き椅子 CC-30",
    brand: "アイリスオーヤマ",
    chairType: "high-seat-armchair",
    blurb:
      "4kgの軽さで女性ひとりでも楽に移動できるコンパクトチェア。座面高は45cmで一般的なソファより立ち上がりやすく、折りたたみ機能で使わないときはすっきり収納できます。コスパ重視でサブチェアとして使うのにも向いています。",
    pros: [
      "約4kgと軽量で移動が簡単",
      "折りたたみで収納スペースを取らない",
      "価格が手ごろで試しやすい",
    ],
    cons: [
      "長時間の使用にはクッションが物足りない場合も",
      "高さ調節機能がない",
    ],
    specs: {
      seatHeight: "45cm",
      dimensions: "W52 × D55 × H82cm（折りたたみ時：W52 × D14 × H82cm）",
      weight: "4kg",
      weightCapacity: "80kg",
      material: "スチールフレーム、ポリエステル",
    },
    priceBand: "〜¥15,000",
    imageUrl: "/images/high-02.jpg",
    amazonUrl: "https://www.amazon.co.jp/dp/PLACEHOLDER_CC30",
    rakutenUrl: "https://search.rakuten.co.jp/search/mall/アイリスオーヤマ+折りたたみ肘付き椅子/",
  },

  // ── 腰痛サポートチェア ──────────────────────────────────────
  {
    id: "ergo-01",
    name: "腰痛対策チェア ランバーサポート付き ERG-X",
    brand: "オカムラ",
    chairType: "ergonomic-back-support",
    blurb:
      "オフィスチェアの名門・オカムラが設計した家庭用腰痛対策チェア。独立したランバーサポートが腰椎の自然なカーブを維持し、長時間座っても腰への負担を軽減します。座面奥行きも調整できるため、背が低い方から高い方まで対応できます。",
    pros: [
      "ランバーサポートの高さと圧力が独立して調整できる",
      "座面奥行きの調節機能で様々な体格に対応",
      "ヘッドレスト付きで頭・首もサポート",
    ],
    cons: [
      "キャスター付きのため、フローリング用のマットが別途必要な場合も",
      "ハイエンドモデルは価格が高い",
    ],
    specs: {
      seatHeight: "40〜50cm（調節可）",
      dimensions: "W68 × D60〜68 × H105〜120cm",
      weight: "17kg",
      weightCapacity: "100kg",
      material: "メッシュ（背）、ウレタンフォーム（座）",
    },
    priceBand: "¥30,000〜¥60,000",
    imageUrl: "/images/ergo-01.jpg",
    amazonUrl: "https://www.amazon.co.jp/dp/PLACEHOLDER_ERGX",
    rakutenUrl: "https://search.rakuten.co.jp/search/mall/オカムラ+腰痛対策チェア/",
  },

  // ── 移乗補助チェア ──────────────────────────────────────
  {
    id: "transfer-01",
    name: "回転移乗チェア RTC-10",
    brand: "パラマウントベッド",
    chairType: "transfer-mobility",
    blurb:
      "医療・介護機器の専門メーカー、パラマウントベッドが開発した移乗専用チェア。360度回転する座面と着脱式アームレストが、ベッドから車いすへの移乗を介護者ひとりでも安全に行えるよう設計されています。病院での実績が家庭での安心感につながります。",
    pros: [
      "360度回転座面でベッド・車いすへの移乗が楽",
      "着脱式アームレストで横からの乗り移りに対応",
      "ブレーキ付きキャスターで移乗中の動きを防止",
    ],
    cons: [
      "価格が高め",
      "専用的な設計のためインテリアとしては使いにくい",
    ],
    specs: {
      seatHeight: "42cm（固定）",
      dimensions: "W55 × D52 × H78cm",
      weight: "9kg",
      weightCapacity: "100kg",
      material: "スチールフレーム、PVCシート（防水・抗菌）",
    },
    priceBand: "¥30,000〜¥60,000",
    imageUrl: "/images/transfer-01.jpg",
    amazonUrl: "https://www.amazon.co.jp/dp/PLACEHOLDER_RTC10",
    rakutenUrl: "https://search.rakuten.co.jp/search/mall/パラマウントベッド+移乗チェア/",
  },

  // ── ゼログラビティチェア ──────────────────────────────────────
  {
    id: "zero-01",
    name: "ゼログラビティリクライナー ZGR-Pro",
    brand: "コンフォートスタイル",
    chairType: "zero-gravity-recliner",
    blurb:
      "足元まで覆う大型フットレストと厚みのあるネックピローが特徴のゼログラビティチェア。背もたれを135度まで倒しながらフットレストが自動で連動して上昇し、脚を心臓と同じ高さに保つゼログラビティポジションを簡単に実現。足のむくみが気になる方や、日中の疲れをしっかりとりたいシニアに支持されています。",
    pros: [
      "ゼログラビティポジションで全身の疲労感がほぐれる",
      "厚みのあるネックピローで首・肩のコリを和らげる",
      "屋内外両用のアルミフレームで耐久性が高い",
    ],
    cons: [
      "フルリクライニング時に幅が必要（全長約200cm）",
      "組み立てに15〜20分程度かかる",
    ],
    specs: {
      seatHeight: "44cm",
      dimensions: "W70 × D100〜200 × H100cm（リクライニング時）",
      weight: "11kg",
      weightCapacity: "120kg",
      reclining: "最大135°",
      material: "アルミフレーム、オックスフォード生地",
    },
    priceBand: "¥15,000〜¥30,000",
    imageUrl: "/images/zero-01.jpg",
    amazonUrl: "https://www.amazon.co.jp/dp/PLACEHOLDER_ZGR",
    rakutenUrl: "https://search.rakuten.co.jp/search/mall/ゼログラビティチェア+リクライナー/",
  },

  // ── 追加：リフトチェア ──────────────────────────────────
  {
    id: "lift-03",
    name: "コンパクト電動リフトチェア CL-50",
    brand: "ケアライフ",
    chairType: "lift-recliner",
    blurb:
      "和室やワンルームでも置きやすいコンパクト設計のリフトチェア。幅65cmとスリムながら、座面の前傾角度は最大18度と十分な補助力があります。リモコンはコードレスで、手元に置きやすい大きめのボタン付きです。",
    pros: [
      "幅65cmのスリム設計で狭い部屋にも置きやすい",
      "コードレスリモコンで操作が楽",
      "価格がリフトチェアの中では比較的手ごろ",
    ],
    cons: [
      "座面奥行きが浅めで体格の大きな方には窮屈",
      "フルリクライニング非対応",
    ],
    specs: {
      seatHeight: "43cm",
      dimensions: "W65 × D75〜95 × H92cm",
      weight: "24kg",
      weightCapacity: "90kg",
      reclining: "背もたれ：最大115°、座面前傾18°",
      material: "PVCレザー",
      power: "AC100V",
      warranty: "1年間",
    },
    priceBand: "¥60,000〜¥100,000",
    imageUrl: "/images/lift-03.jpg",
    amazonUrl: "https://www.amazon.co.jp/dp/PLACEHOLDER_CL50",
    rakutenUrl: "https://search.rakuten.co.jp/search/mall/コンパクト+電動リフトチェア/",
  },

  // ── 追加：ハイシート ──────────────────────────────────
  {
    id: "high-03",
    name: "高さ調節付き介護椅子 AJ-40",
    brand: "アロン化成",
    chairType: "high-seat-armchair",
    blurb:
      "座面高を5段階で調節できる介護椅子。使う人の身長や使う場所（食卓・リビング）に合わせて最適な高さを設定できます。肘掛けは取り外し可能で、横からの移乗にも対応。防水シートカバー付きで清潔に保てます。",
    pros: [
      "座面高が5段階調節でき様々な体格・用途に対応",
      "肘掛け着脱可能で移乗にも使える",
      "防水シートカバーでお手入れが簡単",
    ],
    cons: [
      "デザインが機能優先でインテリア性は低い",
      "クッションの厚みが控えめ",
    ],
    specs: {
      seatHeight: "40〜48cm（5段階調節）",
      dimensions: "W55 × D55 × H80〜88cm",
      weight: "7kg",
      weightCapacity: "100kg",
      material: "スチールフレーム、防水PVCシート",
    },
    priceBand: "¥15,000〜¥30,000",
    imageUrl: "/images/high-03.jpg",
    amazonUrl: "https://www.amazon.co.jp/dp/PLACEHOLDER_AJ40",
    rakutenUrl: "https://search.rakuten.co.jp/search/mall/アロン化成+高さ調節椅子/",
  },

  // ── 追加：腰痛サポート ──────────────────────────────────
  {
    id: "ergo-02",
    name: "リクライニング腰痛チェア RC-80",
    brand: "ニトリ",
    chairType: "ergonomic-back-support",
    blurb:
      "リビングに置けるリクライニング式の腰痛対策チェア。ランバーサポート内蔵の背もたれと、オットマン付きで脚も休めます。メッシュ素材で通気性がよく、夏場の長時間使用でも蒸れにくい設計です。コスパを重視する方に人気があります。",
    pros: [
      "オットマン付きで脚も休められる",
      "メッシュ素材で通気性が良い",
      "価格が手ごろで試しやすい",
    ],
    cons: [
      "ランバーサポートの調節機能がない（固定式）",
      "耐荷重が80kgとやや低め",
    ],
    specs: {
      seatHeight: "42cm",
      dimensions: "W65 × D70〜120 × H105cm",
      weight: "14kg",
      weightCapacity: "80kg",
      reclining: "最大135°",
      material: "メッシュ、スチールフレーム",
    },
    priceBand: "¥15,000〜¥30,000",
    imageUrl: "/images/ergo-02.jpg",
    amazonUrl: "https://www.amazon.co.jp/dp/PLACEHOLDER_RC80",
    rakutenUrl: "https://search.rakuten.co.jp/search/mall/リクライニング+腰痛チェア+オットマン/",
  },
  {
    id: "ergo-03",
    name: "姿勢サポートチェア シニアモデル PS-S",
    brand: "バランスラボ",
    chairType: "ergonomic-back-support",
    blurb:
      "骨盤を立てて座ることを促す設計の姿勢サポートチェア。座面がわずかに前傾しており、自然と背筋が伸びる姿勢を維持しやすくなっています。長時間の読書や趣味の作業をするシニアに、腰痛予防として選ばれています。",
    pros: [
      "骨盤を立てる設計で自然と正しい姿勢になる",
      "コンパクトで場所を取らない",
      "軽量で移動しやすい",
    ],
    cons: [
      "慣れが必要（最初は座り心地が独特）",
      "リクライニング機能なし",
    ],
    specs: {
      seatHeight: "45cm",
      dimensions: "W48 × D50 × H85cm",
      weight: "6kg",
      weightCapacity: "100kg",
      material: "合板、ウレタンフォーム、ファブリック",
    },
    priceBand: "¥15,000〜¥30,000",
    imageUrl: "/images/ergo-03.jpg",
    amazonUrl: "https://www.amazon.co.jp/dp/PLACEHOLDER_PSS",
    rakutenUrl: "https://search.rakuten.co.jp/search/mall/姿勢サポートチェア+シニア/",
  },

  // ── 追加：移乗チェア ──────────────────────────────────
  {
    id: "transfer-02",
    name: "シャワー・トイレ兼用移乗チェア ST-20",
    brand: "リッチェル",
    chairType: "transfer-mobility",
    blurb:
      "浴室とトイレの両方で使える多目的移乗チェア。防水・防錆仕様のアルミフレームで、シャワーチェアとしても機能します。座面中央が開口しているため、トイレでの座位姿勢を保ったまま排泄介助が可能です。",
    pros: [
      "浴室・トイレ両用で1台で複数用途に対応",
      "アルミフレームで錆びにくく軽量",
      "開口座面でトイレ介助がしやすい",
    ],
    cons: [
      "リビングでの常用椅子としては向かない",
      "クッション性はほぼない",
    ],
    specs: {
      seatHeight: "40〜45cm（調節可）",
      dimensions: "W50 × D48 × H75cm",
      weight: "3.5kg",
      weightCapacity: "100kg",
      material: "アルミフレーム、プラスチックシート",
    },
    priceBand: "¥15,000〜¥30,000",
    imageUrl: "/images/transfer-02.jpg",
    amazonUrl: "https://www.amazon.co.jp/dp/PLACEHOLDER_ST20",
    rakutenUrl: "https://search.rakuten.co.jp/search/mall/シャワーチェア+トイレ+移乗/",
  },
  {
    id: "transfer-03",
    name: "回転スライド移乗チェア RS-30",
    brand: "フランスベッド",
    chairType: "transfer-mobility",
    blurb:
      "座面が回転しながら前方にスライドする独自機構を備えた移乗チェア。ベッドの端に近づけて座面をスライドさせることで、立ちあがる動作を最小限にして移乗できます。介護度が高い方向けの本格モデルです。",
    pros: [
      "回転＋スライドの複合機構で移乗がスムーズ",
      "立ちあがる動作を最小化できる",
      "国内メーカーのアフターサービスが充実",
    ],
    cons: [
      "価格が高い",
      "機構が複雑で定期的なメンテナンスが必要",
    ],
    specs: {
      seatHeight: "42cm",
      dimensions: "W58 × D55 × H80cm",
      weight: "11kg",
      weightCapacity: "100kg",
      material: "スチールフレーム、防水PVC",
    },
    priceBand: "¥60,000〜¥100,000",
    imageUrl: "/images/transfer-03.jpg",
    amazonUrl: "https://www.amazon.co.jp/dp/PLACEHOLDER_RS30",
    rakutenUrl: "https://search.rakuten.co.jp/search/mall/回転スライド+移乗チェア/",
  },

  // ── 追加：ゼログラビティ ──────────────────────────────────
  {
    id: "zero-02",
    name: "屋内用ゼログラビティチェア ZG-Indoor",
    brand: "リラックスホーム",
    chairType: "zero-gravity-recliner",
    blurb:
      "リビング専用に設計されたゼログラビティチェア。ファブリック素材のクッションが厚めで、屋外モデルより座り心地がソフトです。サイドポケット付きでリモコンや雑誌を収納でき、日常の休息椅子として使いやすい設計です。",
    pros: [
      "厚めのクッションで屋内での長時間使用に快適",
      "サイドポケット付きで小物収納に便利",
      "組み立て不要（開梱ですぐ使える）",
    ],
    cons: [
      "屋外使用不可",
      "耐荷重が100kgと標準的",
    ],
    specs: {
      seatHeight: "45cm",
      dimensions: "W72 × D95〜190 × H105cm",
      weight: "13kg",
      weightCapacity: "100kg",
      reclining: "最大130°",
      material: "スチールフレーム、ポリエステルファブリック",
    },
    priceBand: "¥15,000〜¥30,000",
    imageUrl: "/images/zero-02.jpg",
    amazonUrl: "https://www.amazon.co.jp/dp/PLACEHOLDER_ZGIN",
    rakutenUrl: "https://search.rakuten.co.jp/search/mall/ゼログラビティチェア+屋内/",
  },
  {
    id: "zero-03",
    name: "マッサージ機能付きゼログラビティ MZG-100",
    brand: "ドクターエア",
    chairType: "zero-gravity-recliner",
    blurb:
      "ゼログラビティポジションに加えて、腰・背中のバイブレーションマッサージ機能を搭載したモデル。疲労回復とリラクゼーションを同時に求める方向けです。タイマー機能付きで、就寝前の休息ルーティンにも取り入れやすい設計です。",
    pros: [
      "ゼログラビティ＋マッサージの複合機能",
      "タイマー機能で安心して使える",
      "操作パネルが大きくわかりやすい",
    ],
    cons: [
      "価格が高め",
      "電源が必要なためコードの取り回しを考慮する必要あり",
    ],
    specs: {
      seatHeight: "46cm",
      dimensions: "W75 × D100〜195 × H110cm",
      weight: "18kg",
      weightCapacity: "110kg",
      reclining: "最大135°",
      material: "スチールフレーム、PUレザー",
      power: "AC100V",
      warranty: "1年間",
    },
    priceBand: "¥30,000〜¥60,000",
    imageUrl: "/images/zero-03.jpg",
    amazonUrl: "https://www.amazon.co.jp/dp/PLACEHOLDER_MZG",
    rakutenUrl: "https://search.rakuten.co.jp/search/mall/マッサージ+ゼログラビティチェア/",
  },
];

export const getProductsByChairType = (chairType: ChairTypeId): Product[] =>
  PRODUCTS.filter((p) => p.chairType === chairType);

export const getProductById = (id: string): Product | undefined =>
  PRODUCTS.find((p) => p.id === id);
