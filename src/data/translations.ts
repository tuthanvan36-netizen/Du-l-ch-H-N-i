export type Language = 'vi' | 'en' | 'zh' | 'ja';

export interface LanguageOption {
  code: Language;
  label: string;
  shortLabel: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'vi', label: 'Tiếng Việt', shortLabel: 'VI' },
  { code: 'en', label: 'English', shortLabel: 'EN' },
  { code: 'zh', label: '繁體中文', shortLabel: '中文' },
  { code: 'ja', label: '日本語', shortLabel: 'JP' },
];

export interface UITranslations {
  brandName: string;
  navLandmarks: string;
  navCuisine: string;
  navTransit: string;
  navMap: string;
  navPlayGame: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  statHeritageLabel: string;
  statCuisineLabel: string;
  statTransitLabel: string;
  statGameLabel: string;
  landmarksTitle: string;
  landmarksSubtitle: string;
  filterAll: string;
  filterHeritage: string;
  filterSpiritual: string;
  filterOldQuarter: string;
  openHoursLabel: string;
  ticketLabel: string;
  viewDetails: string;
  locateOnMap: string;
  visitInGame: string;
  closeModal: string;
  cuisineTitle: string;
  cuisineSubtitle: string;
  cuisineSpreadCaption: string;
  cuisineMustTry: string;
  transitTitle: string;
  transitSubtitle: string;
  routeCalcTitle: string;
  fromLabel: string;
  toLabel: string;
  distanceLabel: string;
  walkTimeLabel: string;
  evTimeLabel: string;
  busTimeLabel: string;
  itineraryTitle: string;
  tipsTitle: string;
  mapTitle: string;
  mapSubtitle: string;
  mapFilterAll: string;
  mapFilterLandmarks: string;
  mapFilterFood: string;
  mapFilterTransit: string;
  mapSelectHint: string;
  mapZoomIn: string;
  mapZoomOut: string;
  mapResetView: string;
  gameSectionTitle: string;
  gameSectionSubtitle: string;
  gameTitle: string;
  gameSubtitle: string;
  gameStartCta: string;
  gameResumeCta: string;
  gameRestartCta: string;
  gameFullscreenCta: string;
  gameExitFullscreenCta: string;
  gameStampsLabel: string;
  gameScoreLabel: string;
  gameControlsHint: string;
  gameInteractPrompt: string;
  gamePausedTitle: string;
  gameVictoryTitle: string;
  gameVictorySubtitle: string;
  gamePlayAgain: string;
  gameQuizBonus: string;
  gameCollectStamp: string;
  gameTimeLabel: string;
  gameCorrectAnswer: string;
  gameWrongAnswer: string;
  gameContinue: string;
  gameGuideQuote: string;
  footerNote: string;
}

export const TRANSLATIONS: Record<Language, UITranslations> = {
  vi: {
    brandName: 'Hà Nội Ký',
    navLandmarks: 'Địa danh',
    navCuisine: 'Ẩm thực',
    navTransit: 'Di chuyển',
    navMap: 'Bản đồ số',
    navPlayGame: 'Trò chơi',
    heroTitle: 'Ngàn năm Thăng Long trong từng bước dạo phố',
    heroSubtitle:
      'Khám phá di sản cổ kính, hương vị phố cổ trứ danh, hướng dẫn di chuyển thông minh và trò chơi dạo bước văn hóa cùng hướng dẫn viên Hà My.',
    heroPrimaryCta: 'Mở Bản đồ số',
    heroSecondaryCta: 'Chơi Dạo Bước Hà Nội',
    statHeritageLabel: 'Địa danh biểu tượng',
    statCuisineLabel: 'Món ngon kinh kỳ',
    statTransitLabel: 'Tuyến di chuyển tiện lợi',
    statGameLabel: 'Dấu ấn văn hóa tương tác',
    landmarksTitle: 'Địa danh biểu tượng Hà Nội',
    landmarksSubtitle:
      'Từ hồ Hoàn Kiếm linh thiêng đến Văn Miếu ngàn năm văn hiến — chọn điểm dừng để xem lịch sử, giờ mở cửa và lộ trình.',
    filterAll: 'Tất cả',
    filterHeritage: 'Di sản lịch sử',
    filterSpiritual: 'Tâm linh & Hồ',
    filterOldQuarter: 'Phố cổ & Cầu',
    openHoursLabel: 'Giờ mở cửa',
    ticketLabel: 'Giá vé',
    viewDetails: 'Xem chi tiết',
    locateOnMap: 'Xem trên bản đồ',
    visitInGame: 'Ghé thăm trong game',
    closeModal: 'Đóng',
    cuisineTitle: 'Tinh hoa ẩm thực Hà Thành',
    cuisineSubtitle:
      'Những thức quà tinh tế làm nên linh hồn phố cổ: nước dùng thanh ngọt, chả nướng than hoa và cà phê trứng béo ngậy.',
    cuisineSpreadCaption: 'Mâm vị Hà Nội truyền thống: Phở bò, Bún chả nem rán và Cà phê trứng nóng',
    cuisineMustTry: 'Địa chỉ gợi ý',
    transitTitle: 'Hướng dẫn di chuyển & Lịch trình',
    transitSubtitle:
      'Kết hợp xe buýt điện, tàu điện trên cao, Xanh SM và dạo bộ cuối tuần để tối ưu thời gian khám phá nội đô.',
    routeCalcTitle: 'Ước tính quãng đường nhanh',
    fromLabel: 'Điểm xuất phát',
    toLabel: 'Điểm đến',
    distanceLabel: 'Khoảng cách',
    walkTimeLabel: 'Đi bộ',
    evTimeLabel: 'Taxi / Xe điện',
    busTimeLabel: 'Xe buýt',
    itineraryTitle: 'Lộ trình gợi ý 1 ngày trọn vẹn',
    tipsTitle: 'Mẹo nhỏ cho du khách',
    mapTitle: 'Bản đồ số du lịch Hà Nội',
    mapSubtitle:
      'Bấm vào từng điểm ghim trên bản đồ minh họa để xem khoảng cách, tuyến đường di chuyển hoặc nhảy thẳng vào trò chơi.',
    mapFilterAll: 'Tất cả điểm',
    mapFilterLandmarks: 'Địa danh',
    mapFilterFood: 'Ẩm thực',
    mapFilterTransit: 'Trạm trung chuyển',
    mapSelectHint: 'Chọn một điểm trên bản đồ để xem hướng dẫn chi tiết',
    mapZoomIn: 'Phóng to',
    mapZoomOut: 'Thu nhỏ',
    mapResetView: 'Đặt lại góc nhìn',
    gameSectionTitle: 'Trò chơi văn hóa: Dạo bước cùng Hà My',
    gameSectionSubtitle:
      'Điều khiển hướng dẫn viên Hà My trong tà áo dài hồng đi dạo trên bản đồ Hà Nội, tương tác với các địa danh và sưu tầm đủ 6 dấu ấn di sản.',
    gameTitle: 'Dạo Bước Hà Nội',
    gameSubtitle: 'Thu thập 6 dấu ấn văn hóa quanh Hồ Gươm, Phố Cổ và Văn Miếu',
    gameStartCta: 'Bắt đầu khám phá',
    gameResumeCta: 'Tiếp tục chơi',
    gameRestartCta: 'Chơi lại',
    gameFullscreenCta: 'Toàn màn hình',
    gameExitFullscreenCta: 'Thu gọn',
    gameStampsLabel: 'Dấu ấn',
    gameScoreLabel: 'Điểm văn hóa',
    gameControlsHint: 'WASD / Phím mũi tên để đi · Shift chạy · Space nhảy · E tương tác · Chạm bản đồ để đi tới',
    gameInteractPrompt: 'Nhấn E hoặc bấm Tương tác',
    gamePausedTitle: 'Tạm dừng chuyến dạo chơi',
    gameVictoryTitle: 'Hoàn thành hành trình Hà Nội!',
    gameVictorySubtitle: 'Bạn và Hà My đã sưu tầm trọn bộ 6 dấu ấn văn hóa kinh kỳ.',
    gamePlayAgain: 'Khám phá lại',
    gameQuizBonus: 'Câu hỏi văn hóa (+50 điểm)',
    gameCollectStamp: 'Nhận dấu ấn & Tiếp tục',
    gameTimeLabel: 'Thời gian',
    gameCorrectAnswer: 'Tuyệt vời! Bạn nhận được +50 điểm văn hóa.',
    gameWrongAnswer: 'Gần đúng rồi! Hà My đã lưu lại thông tin thú vị cho bạn.',
    gameContinue: 'Đi tiếp nào',
    gameGuideQuote: '“Hãy cùng Hà My dạo qua 36 phố phường và khám phá hồn cốt Thăng Long nhé!”',
    footerNote: 'Hà Nội Ký · Cẩm nang du lịch văn hóa, bản đồ số & trải nghiệm tương tác.',
  },
  en: {
    brandName: 'Hanoi Chronicle',
    navLandmarks: 'Landmarks',
    navCuisine: 'Cuisine',
    navTransit: 'Transit',
    navMap: 'Digital Map',
    navPlayGame: 'Mini-Game',
    heroTitle: 'A Millennium of Thang Long in Every Street Walk',
    heroSubtitle:
      'Explore timeless heritage sites, iconic Old Quarter street food, smart local transit guides, and an interactive cultural walk with guide Ha My.',
    heroPrimaryCta: 'Open Digital Map',
    heroSecondaryCta: 'Play Cultural Walk',
    statHeritageLabel: 'Iconic Landmarks',
    statCuisineLabel: 'Signature Dishes',
    statTransitLabel: 'Transit Options',
    statGameLabel: 'Collectible Stamps',
    landmarksTitle: 'Iconic Hanoi Landmarks',
    landmarksSubtitle:
      'From sacred Hoan Kiem Lake to the thousand-year Temple of Literature — pick a stop for history, opening hours, and directions.',
    filterAll: 'All Sites',
    filterHeritage: 'Historic Heritage',
    filterSpiritual: 'Temples & Lakes',
    filterOldQuarter: 'Old Quarter & Bridge',
    openHoursLabel: 'Hours',
    ticketLabel: 'Admission',
    viewDetails: 'View Details',
    locateOnMap: 'Locate on Map',
    visitInGame: 'Visit in Mini-Game',
    closeModal: 'Close',
    cuisineTitle: 'Hanoi Culinary Treasures',
    cuisineSubtitle:
      'Refined northern flavors rooted in Old Quarter craft: slow-simmered pho broth, charcoal-grilled bun cha, and velvety egg coffee.',
    cuisineSpreadCaption: 'Classic Hanoi Tasting Table: Beef Pho, Charcoal Bun Cha, Crispy Nem & Egg Coffee',
    cuisineMustTry: 'Recommended Spots',
    transitTitle: 'Getting Around & Day Itinerary',
    transitSubtitle:
      'Combine electric buses, elevated metro lines, Xanh SM EV rides, and weekend pedestrian zones to navigate central Hanoi effortlessly.',
    routeCalcTitle: 'Quick Distance Estimator',
    fromLabel: 'Origin',
    toLabel: 'Destination',
    distanceLabel: 'Distance',
    walkTimeLabel: 'Walking',
    evTimeLabel: 'EV Taxi / Grab',
    busTimeLabel: 'Public Bus',
    itineraryTitle: 'Recommended 1-Day Cultural Loop',
    tipsTitle: 'Practical Traveler Tips',
    mapTitle: 'Interactive Hanoi Digital Map',
    mapSubtitle:
      'Tap any illustrated pin to inspect distances, transit routes, or launch straight to that cultural station inside the mini-game.',
    mapFilterAll: 'All Pins',
    mapFilterLandmarks: 'Landmarks',
    mapFilterFood: 'Cuisine',
    mapFilterTransit: 'Transit Hubs',
    mapSelectHint: 'Select a pin on the map to view route and cultural details',
    mapZoomIn: 'Zoom In',
    mapZoomOut: 'Zoom Out',
    mapResetView: 'Reset View',
    gameSectionTitle: 'Cultural Mini-Game: Stroll with Ha My',
    gameSectionSubtitle:
      'Guide Ha My in her rose-pink Ao Dai across the illustrated Hanoi map, interact with cultural landmarks, and collect all 6 heritage stamps.',
    gameTitle: 'Hanoi Cultural Walk',
    gameSubtitle: 'Collect 6 heritage stamps around Hoan Kiem, Old Quarter, and Temple of Literature',
    gameStartCta: 'Start Adventure',
    gameResumeCta: 'Resume Walk',
    gameRestartCta: 'Restart',
    gameFullscreenCta: 'Fullscreen',
    gameExitFullscreenCta: 'Exit Fullscreen',
    gameStampsLabel: 'Stamps',
    gameScoreLabel: 'Culture Score',
    gameControlsHint: 'WASD / Arrows Move · Shift Run · Space Jump · E Interact · Click map to walk',
    gameInteractPrompt: 'Press E or Tap Interact',
    gamePausedTitle: 'Journey Paused',
    gameVictoryTitle: 'Hanoi Heritage Completed!',
    gameVictorySubtitle: 'You and Ha My collected all 6 iconic cultural stamps of the capital.',
    gamePlayAgain: 'Play Again',
    gameQuizBonus: 'Cultural Trivia (+50 pts)',
    gameCollectStamp: 'Collect Stamp & Continue',
    gameTimeLabel: 'Time',
    gameCorrectAnswer: 'Spot on! You earned +50 cultural points.',
    gameWrongAnswer: 'Nice try! Ha My saved the story note in your stamp book.',
    gameContinue: 'Keep Exploring',
    gameGuideQuote: '“Let’s stroll through Hanoi’s 36 Old Streets and discover living heritage together!”',
    footerNote: 'Hanoi Chronicle · Cultural travel guide, digital map & interactive walk.',
  },
  zh: {
    brandName: '河內紀行',
    navLandmarks: '名勝古蹟',
    navCuisine: '地道美食',
    navTransit: '交通指南',
    navMap: '數字地圖',
    navPlayGame: '文化小遊戲',
    heroTitle: '漫步千年昇龍古都，細品河內街巷韻味',
    heroSubtitle:
      '探索百年名勝、三十六行街地道美食、便捷城市交通指南，並與導覽員河美一起在手繪地圖上體驗互動文化漫步。',
    heroPrimaryCta: '開啟數字地圖',
    heroSecondaryCta: '遊玩河內漫步',
    statHeritageLabel: '代表性地標',
    statCuisineLabel: '必吃經典美食',
    statTransitLabel: '便捷交通方式',
    statGameLabel: '互動文化印章',
    landmarksTitle: '河內著名文化地標',
    landmarksSubtitle:
      '從靈秀的還劍湖到千年文廟國子監，點擊任意景點即可查看歷史故事、開放時間與交通方式。',
    filterAll: '全部景點',
    filterHeritage: '歷史古蹟',
    filterSpiritual: '寺廟與湖泊',
    filterOldQuarter: '老城與古橋',
    openHoursLabel: '開放時間',
    ticketLabel: '門票價格',
    viewDetails: '查看詳情',
    locateOnMap: '在地圖上查看',
    visitInGame: '在遊戲中前往',
    closeModal: '關閉',
    cuisineTitle: '河內必吃地道美食',
    cuisineSubtitle:
      '凝聚老城匠心的經典風味：慢火熬煮的牛肉河粉、炭烤豬肉米線與綿密香濃的雞蛋咖啡。',
    cuisineSpreadCaption: '河內傳統美食席：牛肉河粉、炭烤肉米線配炸春捲與熱雞蛋咖啡',
    cuisineMustTry: '推薦老店',
    transitTitle: '交通指南與一日遊路線',
    transitSubtitle:
      '結合電動巴士、高架輕軌、綠色電動計程車與週末步行街，輕鬆暢遊河內市中心。',
    routeCalcTitle: '景點距離速算',
    fromLabel: '出發地',
    toLabel: '目的地',
    distanceLabel: '距離',
    walkTimeLabel: '步行',
    evTimeLabel: '電動計程車',
    busTimeLabel: '公車',
    itineraryTitle: '精選一日文化環線',
    tipsTitle: '旅遊小貼士',
    mapTitle: '河內旅遊互動數字地圖',
    mapSubtitle:
      '點擊手繪地圖上的地標圖釘，即可查看路線距離與交通指引，或直接跳轉至互動小遊戲打卡。',
    mapFilterAll: '全部標記',
    mapFilterLandmarks: '名勝地標',
    mapFilterFood: '特色美食',
    mapFilterTransit: '交通樞紐',
    mapSelectHint: '點擊地圖上的任意圖釘以查看詳情',
    mapZoomIn: '放大',
    mapZoomOut: '縮小',
    mapResetView: '重設視角',
    gameSectionTitle: '互動文化小遊戲：與河美漫步河內',
    gameSectionSubtitle:
      '操控身穿粉色蓮花奧黛的導覽員河美，在手繪河內地圖上自由移動，與文化地標互動並集齊 6 枚文化印章。',
    gameTitle: '漫步河內',
    gameSubtitle: '在還劍湖、三十六行街與文廟收集 6 枚文化印章',
    gameStartCta: '開始探索',
    gameResumeCta: '繼續遊戲',
    gameRestartCta: '重新開始',
    gameFullscreenCta: '全螢幕',
    gameExitFullscreenCta: '退出全螢幕',
    gameStampsLabel: '印章',
    gameScoreLabel: '文化積分',
    gameControlsHint: 'WASD / 方向鍵移動 · Shift 奔跑 · 空白鍵跳躍 · E 互動 · 點擊地圖自動前往',
    gameInteractPrompt: '按 E 鍵或點擊互動',
    gamePausedTitle: '旅程暫停',
    gameVictoryTitle: '完成河內文化探索！',
    gameVictorySubtitle: '你與河美已成功集齊全套 6 枚河內文化印章。',
    gamePlayAgain: '再玩一次',
    gameQuizBonus: '文化問答 (+50 分)',
    gameCollectStamp: '蓋章並繼續',
    gameTimeLabel: '耗時',
    gameCorrectAnswer: '太棒了！獲得 +50 文化積分。',
    gameWrongAnswer: '很接近了！河美已為你記錄這段文化故事。',
    gameContinue: '繼續探索',
    gameGuideQuote: '「快跟河美一起走進河內三十六行街，感受千年古都的魅力吧！」',
    footerNote: '河內紀行 · 文化旅遊指南、互動數字地圖與小遊戲體驗。',
  },
  ja: {
    brandName: 'ハノイ紀行',
    navLandmarks: '名所',
    navCuisine: 'グルメ',
    navTransit: '交通案内',
    navMap: 'デジタル地図',
    navPlayGame: 'ミニゲーム',
    heroTitle: '千年の歴史が息づく、ハノイ街歩き案内',
    heroSubtitle:
      '歴史ある名所や旧市街の絶品グルメ、便利な交通アクセス、そして案内人ハミと一緒に巡る体験型文化ミニゲームをお届けします。',
    heroPrimaryCta: 'デジタル地図を開く',
    heroSecondaryCta: '文化散策ゲームへ',
    statHeritageLabel: '象徴的な名所',
    statCuisineLabel: '伝統グルメ',
    statTransitLabel: '便利な移動手段',
    statGameLabel: '文化スタンプ',
    landmarksTitle: 'ハノイの代表的な観光名所',
    landmarksSubtitle:
      '神聖なホアンキエム湖から千年の歴史を誇る文廟まで。スポットを選んで歴史や営業時間、アクセスを確認できます。',
    filterAll: 'すべて',
    filterHeritage: '歴史遺産',
    filterSpiritual: '寺院と湖',
    filterOldQuarter: '旧市街と橋',
    openHoursLabel: '営業時間',
    ticketLabel: '入場料',
    viewDetails: '詳細を見る',
    locateOnMap: '地図で見る',
    visitInGame: 'ゲームで訪れる',
    closeModal: '閉じる',
    cuisineTitle: 'ハノイ珠玉のローカルグルメ',
    cuisineSubtitle:
      '旧市街の職人技が光る北部ベトナム料理。澄んだ牛肉フォー、炭火焼きブンチャ、濃厚なエッグコーヒーを堪能。',
    cuisineSpreadCaption: 'ハノイ伝統の食卓：牛肉フォー、炭火ブンチャ＆揚げ春巻き、エッグコーヒー',
    cuisineMustTry: 'おすすめの名店',
    transitTitle: '市内アクセス＆モデルコース',
    transitSubtitle:
      '電気バスや都市鉄道メトロ、電気タクシー Xanh SM、週末の歩行者天国を組み合わせて快適に移動できます。',
    routeCalcTitle: 'スポット間ルート目安',
    fromLabel: '出発地',
    toLabel: '目的地',
    distanceLabel: '距離',
    walkTimeLabel: '徒歩',
    evTimeLabel: 'EVタクシー',
    busTimeLabel: '路線バス',
    itineraryTitle: '1日満喫モデルコース',
    tipsTitle: '旅のお役立ちヒント',
    mapTitle: 'ハノイ観光デジタルマップ',
    mapSubtitle:
      'イラストマップ上のピンをタップすると、名所の詳細や移動ルートを確認したり、そのままミニゲームへ移動できます。',
    mapFilterAll: 'すべて表示',
    mapFilterLandmarks: '観光名所',
    mapFilterFood: 'グルメ',
    mapFilterTransit: '乗換ハブ',
    mapSelectHint: '地図上のピンを選択して詳細を表示',
    mapZoomIn: '拡大',
    mapZoomOut: '縮小',
    mapResetView: 'リセット',
    gameSectionTitle: '文化ミニゲーム：ハミと巡るハノイ散歩',
    gameSectionSubtitle:
      'ピンクのアオザイを着た案内人ハミを操作して、ハノイのイラストマップを歩き回り、6つの文化スタンプを集めましょう。',
    gameTitle: 'ハノイ文化散歩',
    gameSubtitle: 'ホアンキエム湖・旧市街・文廟を巡って6つのスタンプを集めよう',
    gameStartCta: '冒険を始める',
    gameResumeCta: '再開する',
    gameRestartCta: 'やり直す',
    gameFullscreenCta: '全画面',
    gameExitFullscreenCta: '元に戻す',
    gameStampsLabel: 'スタンプ',
    gameScoreLabel: '文化スコア',
    gameControlsHint: 'WASD / 矢印キーで移動 · Shift 走る · Space ジャンプ · E 調べる · 地図クリックで移動',
    gameInteractPrompt: 'Eキー または タップで調べる',
    gamePausedTitle: '一時停止中',
    gameVictoryTitle: 'ハノイ文化スタンプ制覇！',
    gameVictorySubtitle: 'ハミと一緒に首都ハノイの6つの文化遺産スタンプをすべて集めました。',
    gamePlayAgain: 'もう一度遊ぶ',
    gameQuizBonus: '文化クイズ (+50点)',
    gameCollectStamp: 'スタンプを獲得して次へ',
    gameTimeLabel: 'タイム',
    gameCorrectAnswer: '正解！+50 文化ポイント獲得。',
    gameWrongAnswer: 'おしい！ハミが豆知識をスタンプ帳にメモしました。',
    gameContinue: '探索を続ける',
    gameGuideQuote: '「ハミと一緒にハノイ36通りを歩いて、生きた歴史を見つけに行きましょう！」',
    footerNote: 'ハノイ紀行 · 文化観光ガイド・デジタル地図＆体験型ミニゲーム',
  },
};
