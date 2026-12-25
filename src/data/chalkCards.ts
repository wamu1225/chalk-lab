// チョーク図鑑のカードデータ。サイトの核となるコレクション要素。
// front=やさしい一言（全年齢）/ back=大人向けトリビア。事実は docs/gemini-research.md 由来。

export type CardCategory =
  | 'board'     // 黒板用
  | 'material'  // 成分
  | 'legend'    // 伝説
  | 'geology'   // 地質
  | 'eco'       // エコ
  | 'sports'    // スポーツ・特殊
  | 'health'    // 健康・掃除
  | 'compare';  // 比較

export type ChalkCard = {
  id: string;
  name: string;
  emoji: string;
  rarity: 1 | 2 | 3;          // レア度（固定）。3がもっとも希少
  category: CardCategory;
  front: string;              // 表面：やさしい一言
  back: string;               // 裏面：もう一歩くわしいトリビア
  relatedSectionId: string;   // このよみものを読むと「発見」
};

export const CATEGORY_LABEL: Record<CardCategory, string> = {
  board: '黒板用',
  material: '成分',
  legend: '伝説',
  geology: '地質',
  eco: 'エコ',
  sports: 'スポーツ・特殊',
  health: '健康・掃除',
  compare: '比較',
};

export const CHALK_CARDS: ChalkCard[] = [
  // ── 黒板用 ──
  {
    id: 'white-chalk', name: '白墨（はくぼく）', emoji: '✏️', rarity: 1, category: 'board',
    front: 'いちばん基本の白いチョーク。黒板に本文を書く主役。',
    back: '摩擦で削れた粉が、黒板表面の細かいデコボコにひっかかって文字になる。鉛筆が紙に黒鉛をのせるのと同じ原理。',
    relatedSectionId: 'basics',
  },
  {
    id: 'color-chalk', name: '色チョーク', emoji: '🎨', rarity: 1, category: 'board',
    front: '赤・青・黄・緑など。強調や図に使う。',
    back: '白い土台に顔料（色のもとの粉）を混ぜて作る。色だけで区別せず下線や囲みも添えると、より多くの人に伝わる。',
    relatedSectionId: 'types',
  },
  {
    id: 'dustless', name: 'ダストレスチョーク', emoji: '🌀', rarity: 2, category: 'board',
    front: '粉が舞い散りにくいチョーク。今の学校の主流。',
    back: '「粉ゼロ」ではなく「舞いにくい」の意味。つぶの重い炭酸カルシウムを高密度に固め、消したとき粉が垂直に落ちやすくしている。',
    relatedSectionId: 'types',
  },
  {
    id: 'luminous', name: '蛍光チョーク', emoji: '✨', rarity: 2, category: 'board',
    front: '暗い教室でもくっきり見える、発色の強いチョーク。',
    back: '顔料を多めに入れるため、やや消えにくい。別珍（ベロア）生地の黒板消しが向いている。',
    relatedSectionId: 'types',
  },

  // ── 成分 ──
  {
    id: 'calcium-carbonate', name: '炭酸カルシウム', emoji: '🐚', rarity: 1, category: 'material',
    front: '石灰石や貝殻の主成分。チョークの主要な材料。',
    back: '粒が詰まって折れにくく、粉が散りにくい。ダストレスチョークの土台になる身近な鉱物。',
    relatedSectionId: 'basics',
  },
  {
    id: 'gypsum', name: '石膏（せっこう）', emoji: '🧱', rarity: 2, category: 'material',
    front: '焼き石膏に水を混ぜると固まる、もう一つのチョーク材料。',
    back: '硫酸カルシウム。水と反応して固まると、乾かすだけでは元の粉に戻りません。やわらかく太字向きだが粉が舞いやすい。',
    relatedSectionId: 'making',
  },

  // ── 伝説 ──
  {
    id: 'hagoromo', name: '羽衣（ハゴロモ）チョーク', emoji: '👑', rarity: 3, category: 'legend',
    front: '「チョーク界のロールスロイス」と呼ばれた伝説の名品。',
    back: 'なめらかな書き味・折れにくさ・手が汚れにくさで世界の数学者に愛された。2015年の廃業時は買いだめ騒動「Chalkapocalypse」が発生。製法は韓国に受け継がれた。',
    relatedSectionId: 'hagoromo',
  },

  // ── 地質 ──
  {
    id: 'chalk-rock', name: '白亜（はくあ）', emoji: '⛰️', rarity: 2, category: 'geology',
    front: '白くやわらかい石灰岩。英語で chalk＝チョークそのもの。',
    back: '昔の黒板チョークはこの天然の白亜を削って作られた。チョークの名前はこの岩に由来する。',
    relatedSectionId: 'geology',
  },
  {
    id: 'coccolith', name: '円石藻（えんせきそう）', emoji: '🦠', rarity: 3, category: 'geology',
    front: '白い崖を作った、目に見えない小さなプランクトン。',
    back: '炭酸カルシウムの殻（コッコリス）の大きさは数千分の1ミリほど。その殻が積もり固まって白亜の地層になった。',
    relatedSectionId: 'geology',
  },
  {
    id: 'cretaceous', name: '白亜紀（はくあき）', emoji: '🦕', rarity: 2, category: 'geology',
    front: '恐竜が栄えた時代。名前の由来はチョーク。',
    back: '英語 Cretaceous はラテン語でチョークを意味する creta が語源。この時代に円石藻が大量に増え、分厚い白亜の地層を作った。',
    relatedSectionId: 'geology',
  },

  // ── エコ ──
  {
    id: 'scallop', name: 'ホタテ貝殻チョーク', emoji: '🐚', rarity: 3, category: 'eco',
    front: '捨てられるホタテの貝殻から生まれたエコなチョーク。',
    back: '貝殻は高純度の炭酸カルシウム。混ぜすぎると硬くなりすぎるため、一定割合だけ配合して折れにくさと書き味を両立。資源の循環の好例。',
    relatedSectionId: 'making',
  },
  {
    id: 'eggshell', name: '卵殻チョーク', emoji: '🥚', rarity: 2, category: 'eco',
    front: '卵の殻（卵殻カルシウム）を活かしたチョークもある。',
    back: 'ホタテ貝殻と同じ発想。捨てられる資源を毎日使う道具に変える取り組みのひとつ。',
    relatedSectionId: 'making',
  },

  // ── スポーツ・特殊 ──
  {
    id: 'climbing', name: 'クライミングチョーク', emoji: '🧗', rarity: 2, category: 'sports',
    front: '手にぬる白い粉。すべり止め…ではない？',
    back: '主成分は炭酸マグネシウム。おもな役割は、手の汗を吸ってサラサラに保ち、汗ですべるのを防ぐこと。',
    relatedSectionId: 'sports',
  },
  {
    id: 'billiard', name: 'ビリヤードチョーク', emoji: '🎱', rarity: 2, category: 'sports',
    front: 'キュー先にこすりつける、青や緑の小さな立方体。',
    back: 'キュー先の革と球がすべらないよう摩擦をつける。成分は黒板用と違い、シリカ（二酸化ケイ素）系の専用品。',
    relatedSectionId: 'sports',
  },
  {
    id: 'tailors-chalk', name: 'テーラーズチャコ', emoji: '🧵', rarity: 2, category: 'sports',
    front: '裁縫で布に印をつけるチョーク。',
    back: 'ロウ（ワックス）系などがある。当て紙＋低温アイロンでロウを紙に転写すると、布をいためずに消せる。',
    relatedSectionId: 'sports',
  },

  // ── 健康・掃除 ──
  {
    id: 'dust', name: '舞い散る粉', emoji: '🧹', rarity: 1, category: 'health',
    front: 'チョークの粉がいちばん舞うのは「消すとき」。',
    back: '黒板消しをたたくと粉が一気に空中へ。たたかず吸い取る・換気する・湿らせて捨てる、で舞う粉をぐっと減らせる。',
    relatedSectionId: 'health',
  },

  // ── 比較 ──
  {
    id: 'blackboard', name: '黒板 vs ホワイトボード', emoji: '⚖️', rarity: 1, category: 'compare',
    front: 'どっちが上ではなく、場面で選ぶのが正解。',
    back: '黒板＋チョークは大きく安く力加減で表現でき、丈夫な表面で何十年も使える。ホワイトボードは粉なしで消しやすいがインク補充が要る。',
    relatedSectionId: 'whiteboard',
  },

  // ── 拡張カード（G-3） ──
  {
    id: 'blackboard-origin', name: '黒板の登場', emoji: '', rarity: 2, category: 'compare',
    front: '黒板は「一度に大勢へ教える」ために広まった道具。',
    back: '大きな板を教室の前にかかげる方式が世界へ広まり、一斉に教える授業のかたちが定着しました。',
    relatedSectionId: 'whiteboard',
  },
  {
    id: 'sidewalk', name: '路面チョーク', emoji: '', rarity: 1, category: 'board',
    front: '地面に大きくお絵かきできる、路面用のチョーク。',
    back: 'ザラついた面ほど、削れた粉がよくひっかかる。つるつるのガラスには書けないのに、コンクリートの路面が格好のキャンバスになるのは、このしくみのおかげ。',
    relatedSectionId: 'types',
  },
  {
    id: 'school-spec', name: '学校用のサイズ', emoji: '', rarity: 1, category: 'board',
    front: '日本の学校で使う炭酸カルシウム製チョークは、長さ約6.3cmが一般的。',
    back: '工場では、練った材料を機械から円柱状に押し出し、63mmに切りそろえて作る。「押し出して・切って・乾かす」は、うどんやパスタの製造ともよく似た方式。',
    relatedSectionId: 'types',
  },
  {
    id: 'cud', name: 'カラーUDチョーク', emoji: '', rarity: 3, category: 'board',
    front: '色の見え方の個人差に配慮した配色のチョーク。',
    back: 'カラーユニバーサルデザイン（CUD）認証がついた製品もあり、多くの人に色が伝わるよう工夫されています。',
    relatedSectionId: 'types',
  },
  {
    id: 'allergy-free', name: 'アレルギー配慮', emoji: '', rarity: 2, category: 'health',
    front: '食物アレルギーに配慮して作られたチョークがある。',
    back: '原因になりうる特定原材料等28品目（2026年の改正前の数え方）を含まないよう配慮した製品も。誤って口に入れても重い害が出にくいよう、安全性が確かめられているものもあります。',
    relatedSectionId: 'health',
  },
  {
    id: 'air-standard', name: '教室の空気の基準', emoji: '', rarity: 3, category: 'health',
    front: '教室の空気は、粉じんを一定以下に保つ決まりがある。',
    back: '学校環境衛生基準では、10マイクロメートル以下の浮遊粉じんを1立方メートルあたり0.10mg以下に保つよう定められています。',
    relatedSectionId: 'health',
  },
  {
    id: 'recycle', name: '資源の循環', emoji: '', rarity: 2, category: 'eco',
    front: 'ごみを毎日使う道具に変える「資源の循環」。',
    back: '日本では2005年からホタテ貝の微粉末を配合したチョークが作られている。北海道の研究機関の資料では、毎年約80トンの貝殻が原料に使われているとされる。',
    relatedSectionId: 'making',
  },
  {
    id: 'limestone', name: '石灰石', emoji: '', rarity: 1, category: 'material',
    front: 'チョークの炭酸カルシウムは、石灰石からもとれる。',
    back: '白い崖をつくる「白亜」も、白くやわらかい石灰岩の仲間。黒板のチョークとドーバーの白い崖は、岩石としては親戚どうしと言える。',
    relatedSectionId: 'basics',
  },
  {
    id: 'pigment', name: '顔料', emoji: '', rarity: 1, category: 'material',
    front: '色チョークの色は「顔料」でつけている。',
    back: '同じ白い土台でも、混ぜる顔料しだいで赤・青・黄・緑に変わる。発色を強めた蛍光チョークは、この顔料を多めに配合している。',
    relatedSectionId: 'basics',
  },
  {
    id: 'dover', name: 'ドーバーの白い崖', emoji: '', rarity: 2, category: 'geology',
    front: 'イギリス・ドーバー海峡の真っ白な崖。',
    back: '何キロも続く白い崖は、おもに小さなプランクトンの殻が積もってできた白亜です。',
    relatedSectionId: 'geology',
  },
  {
    id: 'coating', name: '表面コーティング', emoji: '', rarity: 2, category: 'board',
    front: 'チョークの表面には、手に粉がつきにくい薄い膜。',
    back: '製造の最後に表面をコーティングして、持っても手が汚れにくく、扱いやすくしています。',
    relatedSectionId: 'making',
  },

  // ── 歴史（A1新記事連動） ──
  {
    id: 'nuriita', name: '塗板（ぬりいた）', emoji: '', rarity: 2, category: 'compare',
    front: '黒板のご先祖さま。寺子屋で使われた板。',
    back: '江戸時代の寺子屋などで使われたとされる。明治に黒板が海をわたってくる前から、日本にも「板に塗って書く」文化があった。',
    relatedSectionId: 'history',
  },
  {
    id: 'green-board', name: '緑の黒板', emoji: '', rarity: 1, category: 'board',
    front: '「黒板」なのに緑色。その理由は規格にあり。',
    back: '1950年代、JIS規格の制定をきっかけに塗面が黒から緑系に変わったとされる。名前にだけ「黒」が残った。',
    relatedSectionId: 'history',
  },
  {
    id: 'first-chalk-jp', name: '国産白墨はじまり', emoji: '', rarity: 3, category: 'legend',
    front: '明治8年、七輪で石膏を焼いて作られた最初の国産白墨。',
    back: 'チョークは明治6年に大阪の雑貨商が初輸入し、わずか2年後に国産化されたという。最初の白墨は七輪で石膏を焼いた手作りだった。',
    relatedSectionId: 'history',
  },
];

export const TOTAL_CARDS = CHALK_CARDS.length;

export function cardsForSection(sectionId: string): ChalkCard[] {
  return CHALK_CARDS.filter((c) => c.relatedSectionId === sectionId);
}

export function getCard(id: string): ChalkCard | undefined {
  return CHALK_CARDS.find((c) => c.id === id);
}
