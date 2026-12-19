// 教學策略資料：介紹、使用時機、流程、提醒、用在哪些單元
// 內容整理自四份課程整理中的教學步驟與兩位老師的教學省思
window.GOALS = [];

window.STRATS = [
  {
    id: 'hat', name: '高帽組織圖', goal: 'cmp',
    intro: '比較兩篇文本的圖像工具。帽子上半部分兩欄，各寫一篇獨有的地方（不同）；下面的帽沿寫兩篇共有的地方（相同）。',
    when: ['比較閱讀時，把發現整理在黑板上', '課文與改寫、課文與原作對照', '單元統整，回顧兩篇的異同'],
    flow: ['選定兩篇要比的文本', '帽頂左欄寫 A 獨有', '帽頂右欄寫 B 獨有', '帽沿寫兩篇相同', '由字面往感受、觀點追問', '統整發現'],
    tips: [
      { who: '教學省思', t: '一開始孩子停在字數多寡、字詞不同這類「形式比較」；練習幾次後，能把焦點放在同一層次的感官感受，甚至比出敘寫觀點。' },
      { who: '教學省思', t: '兩次高帽組織圖下來看得到成長：孩子從〈七彩的虹〉發現課文說「很認真」、原詩說「真能幹」，用不同的詞帶來不同感受。' },
    ],
    units: ['env', 'cre', 'rel1'], photos: ['env-03.webp', 'cre-03.webp', 'rel1-03.webp'], diagram: 'hat',
  },
  {
    id: 'preview', name: '強效預覽', pending: true,
    intro: '', when: [], flow: [], tips: [], units: [], photos: [],
  },
  {
    id: 'bridge', name: '321 橋接', pending: true,
    intro: '', when: [], flow: [], tips: [], units: [], photos: [],
  },
  {
    id: 'bubble', name: '泡泡圖', pending: true,
    intro: '', when: [], flow: [], tips: [], units: [], photos: [],
  },
  {
    id: 'chalk', name: '粉筆談話', pending: true,
    intro: '', when: [], flow: [], tips: [], units: [], photos: [],
  },
  {
    id: 'explain', name: '解釋遊戲', goal: 'get',
    intro: '請孩子圈出最有感覺的詞，並說出為什麼。後來延伸成「詞卡版」：把圈出的詞寫在小卡上，一起討論哪些詞拿掉後故事還說得通。',
    when: ['初讀詩歌，連結個人經驗', '要判斷哪些是關鍵詞、哪些是補充', '想聽見每個孩子不同的理解'],
    flow: ['朗讀文本', '老師示範圈詞並說理由', '學生圈出最有感覺的詞', '說出圈選的理由', '比較大家的選擇，回到文本'],
    tips: [
      { who: '教學省思', t: '原本問「最重要的詞」，老師示範圈了「看」，結果多數孩子照抄。改問「最喜歡或最有感覺的詞」並請孩子說理由，回答就多元了。' },
      { who: '教學省思', t: '孩子會用自己的經驗解釋：喜歡花所以圈「花瓣」，喜歡藍色所以圈「天空」。大家分享的詞，也幫助全班更理解原詩。' },
      { who: '教學省思', t: '〈小黑〉加入詞卡版解釋遊戲時，用四個問題幫孩子篩選：哪些詞拿掉後故事仍說得通？哪些是補充、哪些是核心？哪些最能代表人物、地點、事件與結果？只用這些詞能不能把故事重說一遍？' },
    ],
    units: ['env', 'rel2'], photos: ['rel2-02.webp', 'rel2-05.webp'],
  },
  {
    id: 'mountain', name: '爬故事山', pending: true,
    intro: '', when: [], flow: [], tips: [], units: [], photos: [],
  },
  {
    id: 'author', name: '複製作者', pending: true,
    intro: '', when: [], flow: [], tips: [], units: [], photos: [],
  },
  {
    id: 'window', name: '窗型筆記', pending: true,
    intro: '', when: [], flow: [], tips: [], units: [], photos: [],
  },
  {
    id: 'grid', name: '比較方格', pending: true,
    intro: '', when: [], flow: [], tips: [], units: [], photos: [],
  },
];

// 一學期的鷹架：每個單元往上加一層能力
window.PATH = [
  { u: 'env',  skill: '圈出有感覺的詞，比較原作，用句型仿作', ids: ['explain', 'compare', 'pattern'] },
  { u: 'cre',  skill: '五感描述、文轉圖，高帽組織圖比得更深', ids: ['ask', 'draw', 'hat'] },
  { u: 'rel1', skill: '用比較表逐句對照，把詩改寫成記敘文', ids: ['table', 'rewrite'] },
  { u: 'rel2', skill: '篩選關鍵語詞，把記敘文改寫成詩', ids: ['keyword', 'rewrite'] },
];

// 一堂主題課的常見節奏
window.RHYTHM = [
  { t: '引起動機', d: '繪本或生活經驗' },
  { t: '朗讀', d: '老師示範→學生讀' },
  { t: '理解', d: '提問、圈詞、文轉圖' },
  { t: '比較', d: '高帽組織圖、比較表' },
  { t: '表達創作', d: '句型、仿作、改寫' },
  { t: '字詞與習作', d: '認字、迷你課程' },
];
