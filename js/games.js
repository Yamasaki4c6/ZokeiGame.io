/**
 * ゲーム一覧データ
 * ------------------------------------------------------------
 * ここに1件追加するだけで、トップページにカードが増えます。
 *
 *  id          : 英数字の識別子(重複しないように)
 *  title       : ゲームタイトル
 *  genre       : ジャンル(任意)
 *  year        : 制作年(任意)
 *  platform    : 対応環境(任意)
 *  thumbnail   : サムネイル画像(16:9 推奨)
 *  video       : カードにカーソルを合わせたときに流す動画(任意・音声なし)
 *  youtube     : YouTube のURL(任意)。あるとカードをクリックしたときにサイト内で再生されます
 *  gallery     : 詳細に追加で表示する画像(任意・キャラクター設定画など)
 *  description : カーソルを合わせたとき/タップしたときに出る詳細な解説文
 *  tags        : タグ(任意)
 *  credits     : 制作メンバー(任意)
 *  url         : 公式ページのURL。空文字 "" のままだと「準備中」ページに飛びます
 *  x           : 公式XのURL(任意)。あると詳細に「公式X」ボタンが出ます
 */
window.GAMES = [
  {
    id: "hurunokoto",
    title: "布瑠の言",
    genre: "",
    year: "",
    platform: "",
    thumbnail: "assets/img/games/hurunokoto.jpg",
    video: "assets/video/hurunokoto.mp4",
    youtube: "",
    description: "",
    tags: [],
    credits: "",
    url: "https://hurunokoto-web.pages.dev",
    x: "https://x.com/hurunokoto2026"
  },
  {
    id: "full",
    title: "Full",
    genre: "",
    year: "",
    platform: "",
    thumbnail: "assets/img/games/full.jpg",
    video: "",
    description:
      "お掃除AI「イレイズ」となって、ご主人のPCのストレージが満杯にならないよう、出現し続けるファイルやフォルダを制限時間内に削除していくゲーム。迷惑広告を避けながら、消してはいけない重要なファイルを見極めよう。",
    tags: [],
    credits: "",
    url: ""
  },
  {
    id: "junsou-mazoku-gakuen",
    title: "純走魔族学園",
    genre: "",
    year: "",
    platform: "",
    thumbnail: "assets/img/games/junsou.jpg",
    gallery: ["assets/img/games/junsou-gameplay.jpg"],
    video: "",
    description: "",
    tags: [],
    credits: "",
    url: ""
  },
  {
    id: "sara",
    title: "sara",
    genre: "",
    year: "",
    platform: "",
    thumbnail: "assets/img/games/sara.jpg",
    gallery: ["assets/img/games/sara-character.jpg"],
    video: "",
    youtube: "https://youtu.be/FS_LVaajyik",
    description: "",
    tags: [],
    credits: "",
    url: ""
  },
  {
    id: "solo",
    title: "no.one.left",
    genre: "",
    year: "",
    platform: "",
    thumbnail: "assets/img/games/no-one-left.jpg",
    gallery: ["assets/img/games/no-one-left-logo.jpg", "assets/img/games/solo-gameplay.jpg"],
    video: "",
    youtube: "",
    description: "",
    // note: 詳細ダイアログに出す注意書き(不要になったら "" に)
    note: "開発初期段階のため、今後大きく変更される可能性があります。",
    tags: [],
    credits: "",
    url: ""
  }
];
