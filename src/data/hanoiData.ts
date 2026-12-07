import { Language } from './translations';

export type LocalizedText = Record<Language, string>;

export type LandmarkCategory = 'heritage' | 'spiritual' | 'oldQuarter';

export interface LandmarkItem {
  id: string;
  category: LandmarkCategory;
  name: LocalizedText;
  district: LocalizedText;
  hours: LocalizedText;
  ticket: LocalizedText;
  summary: LocalizedText;
  history: LocalizedText;
  transitTip: LocalizedText;
  image?: string;
  svgMotif: 'hoan-kiem' | 'van-mieu' | 'chua-mot-cot' | 'pho-co' | 'long-bien' | 'tran-quoc';
  mapX: number; // 0..100 percentage on illustrated map
  mapY: number; // 0..100 percentage on illustrated map
  lat: number;
  lng: number;
}

export interface CuisineItem {
  id: string;
  name: LocalizedText;
  priceRange: string;
  spots: LocalizedText;
  description: LocalizedText;
  tasteNote: LocalizedText;
  svgMotif: 'pho' | 'bun-cha' | 'ca-phe-trung' | 'cha-ca' | 'banh-cuon' | 'com-vong';
  mapX: number;
  mapY: number;
  lat: number;
  lng: number;
}

export interface TransitMode {
  id: string;
  title: LocalizedText;
  fare: LocalizedText;
  schedule: LocalizedText;
  description: LocalizedText;
  routeExamples: LocalizedText;
}

export interface ItineraryStep {
  time: string;
  title: LocalizedText;
  detail: LocalizedText;
  landmarkId: string;
}

export interface MapHub {
  id: string;
  name: LocalizedText;
  lines: LocalizedText;
  mapX: number;
  mapY: number;
  lat: number;
  lng: number;
}

export interface GameStation {
  id: string;
  landmarkId: string;
  name: LocalizedText;
  stampTitle: LocalizedText;
  pose: 'photo' | 'eating' | 'guiding' | 'greeting';
  x: number; // 0..1000 world units
  y: number; // 0..562.5 world units
  color: string;
  dialogue: LocalizedText;
  question: LocalizedText;
  options: Record<Language, string[]>;
  correctIndex: number;
}

export const ASSETS = {
  heroPanorama: '/src/assets/images/hanoi_hero_panorama_1796658705761.jpg',
  templeLiterature: '/src/assets/images/hanoi_temple_literature_1796658706538.jpg',
  onePillarPagoda: '/src/assets/images/hanoi_one_pillar_pagoda_1796658707472.jpg',
  cuisineSpread: '/src/assets/images/hanoi_cuisine_spread_1796658707852.jpg',
  mascotGuide: '/src/assets/images/hanoi_mascot_guide_1796658709018.jpg',
  mapCartography: '/src/assets/images/hanoi_map_cartography_1796658709191.jpg',
};

export const LANDMARKS: LandmarkItem[] = [
  {
    id: 'hoan-kiem',
    category: 'spiritual',
    name: {
      vi: 'Hồ Hoàn Kiếm & Đền Ngọc Sơn',
      en: 'Hoan Kiem Lake & Ngoc Son Temple',
      zh: '還劍湖與玉山祠',
      ja: 'ホアンキエム湖・玉山祠',
    },
    district: {
      vi: 'Quận Hoàn Kiếm',
      en: 'Hoan Kiem District',
      zh: '還劍郡',
      ja: 'ホアンキエム区',
    },
    hours: {
      vi: '07:00 – 18:00 (Hồ mở cả ngày)',
      en: '07:00 – 18:00 (Lake open 24/7)',
      zh: '07:00 – 18:00（湖區全天開放）',
      ja: '07:00 – 18:00（湖は終日開放）',
    },
    ticket: {
      vi: '50.000đ (Đền Ngọc Sơn)',
      en: '50,000 VND (Ngoc Son Temple)',
      zh: '50,000 越南盾（玉山祠）',
      ja: '50,000 VND（玉山祠）',
    },
    summary: {
      vi: 'Trái tim xanh của thủ đô với Tháp Rùa cổ kính giữa mặt hồ ngọc bích và cầu Thê Húc đỏ son cong như dải lụa.',
      en: 'The emerald heart of Hanoi featuring the historic Turtle Tower and the scarlet curved wooden The Huc Bridge.',
      zh: '首都河內的翠綠心臟，湖心矗立古老龜塔，朱紅色的棲旭橋如絲帶般映照碧波。',
      ja: '亀の塔と朱塗りのテーフック橋がエメラルド色の水面に映える、ハノイ中心部の象徴的スポット。',
    },
    history: {
      vi: 'Gắn liền với truyền thuyết vua Lê Thái Tổ trả gươm thần cho Rùa Vàng thế kỷ XV. Cuối tuần (tối thứ 6 đến hết Chủ nhật), toàn bộ tuyến phố quanh hồ trở thành không gian đi bộ sôi động với nghệ thuật đường phố và trò chơi dân gian.',
      en: 'Tied to the 15th-century legend of Emperor Le Loi returning the enchanted sword to the Golden Turtle. On weekends (Fri evening to Sun), lakeside streets transform into a lively pedestrian promenade.',
      zh: '流傳著十五世紀黎太祖向神龜還劍的傳說。每逢週末晚間至週日，環湖道路變身為熱鬧的步行街，充滿街頭藝文與民俗遊戲。',
      ja: '15世紀のレ・ロイ王の宝剣返還伝説に由来。金曜夜から日曜にかけて湖周辺は歩行者天国となり、伝統遊びや音楽で賑わいます。',
    },
    transitTip: {
      vi: 'Xe buýt 09, 14, 36 dừng ngay Bờ Hồ; hoặc đi City Tour 2 tầng từ Quảng trường Đông Kinh Nghĩa Thục.',
      en: 'Buses 09, 14, 36 stop at Bo Ho; double-decker City Tour departs from Dong Kinh Nghia Thuc Square.',
      zh: '可搭 09、14、36 路公車於還劍湖站下車，或於東京義塾廣場搭乘雙層觀光巴士。',
      ja: '路線バス09・14・36番でボーホー下車、またはドンキンギアトゥック広場発の2階建て観光バスが便利です。',
    },
    image: ASSETS.heroPanorama,
    svgMotif: 'hoan-kiem',
    mapX: 54,
    mapY: 57,
    lat: 21.0287,
    lng: 105.8523,
  },
  {
    id: 'van-mieu',
    category: 'heritage',
    name: {
      vi: 'Văn Miếu – Quốc Tử Giám',
      en: 'Temple of Literature (Van Mieu)',
      zh: '文廟－國子監',
      ja: '文廟・国子監',
    },
    district: {
      vi: 'Quận Đống Đa',
      en: 'Dong Da District',
      zh: '棟多郡',
      ja: 'ドンダー区',
    },
    hours: {
      vi: '08:00 – 17:00 hàng ngày',
      en: '08:00 – 17:00 daily',
      zh: '每日 08:00 – 17:00',
      ja: '毎日 08:00 – 17:00',
    },
    ticket: {
      vi: '70.000đ / người lớn',
      en: '70,000 VND / adult',
      zh: '70,000 越南盾 / 成人',
      ja: '70,000 VND / 大人',
    },
    summary: {
      vi: 'Trường đại học đầu tiên của Việt Nam xây dựng từ năm 1070, nổi bật với Khuê Văn Các và 82 bia Tiến sĩ đặt trên lưng rùa đá.',
      en: 'Vietnam’s first national university founded in 1070, renowned for Khue Van Cac pavilion and 82 stone doctor steles.',
      zh: '建於西元 1070 年的越南第一所最高學府，以奎文閣與 82 座進士龜碑聞名於世。',
      ja: '1070年創建のベトナム最古の大学跡。奎文閣と82基の科挙合格者の石碑が静かな庭園に並びます。',
    },
    history: {
      vi: 'Được UNESCO công nhận Di sản Tư liệu Thế giới cho 82 bia đá Tiến sĩ. Không gian gồm 5 lớp sân vườn cổ kính rợp bóng cây đại, giếng Thiên Quang thanh bình.',
      en: 'Its 82 Doctoral Steles are inscribed on UNESCO’s Memory of the World Register. Five serene courtyards shaded by frangipani trees lead through ancient ceremonial gates.',
      zh: '82 座進士碑名列聯合國教科文組織世界記憶遺產。五進院落古木參天，天光井水波寧靜，書香氣息濃厚。',
      ja: '82基の石碑はユネスコ世界記憶遺産に登録。5つの静謐な中庭と古木が織りなす学問の聖地です。',
    },
    transitTip: {
      vi: 'Cách Ga Metro Cát Linh chỉ 900m (đi bộ 10 phút) hoặc bắt xe buýt 02, 23, 38 dừng tại phố Quốc Tử Giám.',
      en: '900m walk from Cat Linh Metro Station, or take bus 02, 23, 38 directly to Quoc Tu Giam Street.',
      zh: '距離吉靈輕軌站僅 900 公尺（步行約 10 分鐘），或搭 02、23、38 路公車直達國子監街。',
      ja: 'メトロ・カットリン駅から徒歩約10分（900m）、またはバス02・23・38番で国子監通り下車。',
    },
    image: ASSETS.templeLiterature,
    svgMotif: 'van-mieu',
    mapX: 38,
    mapY: 82,
    lat: 21.0276,
    lng: 105.8355,
  },
  {
    id: 'chua-mot-cot',
    category: 'spiritual',
    name: {
      vi: 'Chùa Một Cột & Khu Lăng Bác',
      en: 'One Pillar Pagoda & Ba Dinh Complex',
      zh: '一柱寺與巴亭廣場區',
      ja: '一柱寺・バーディン広場',
    },
    district: {
      vi: 'Quận Ba Đình',
      en: 'Ba Dinh District',
      zh: '巴亭郡',
      ja: 'バーディン区',
    },
    hours: {
      vi: '07:00 – 18:00',
      en: '07:00 – 18:00',
      zh: '07:00 – 18:00',
      ja: '07:00 – 18:00',
    },
    ticket: {
      vi: 'Miễn phí tham quan',
      en: 'Free admission',
      zh: '免費參觀',
      ja: '入場無料',
    },
    summary: {
      vi: 'Ngôi chùa gỗ độc đáo tựa đóa sen vươn lên từ mặt hồ, nằm ngay cạnh Quảng trường Ba Đình lịch sử.',
      en: 'An iconic 11th-century wooden pagoda perched on a single stone pillar like a lotus blossom, beside historic Ba Dinh Square.',
      zh: '建於十一世紀的木造古剎，宛如一朵盛開蓮花亭立於單柱之上，緊鄰莊嚴的巴亭廣場。',
      ja: '蓮池から一本柱で立ち上がる11世紀創建の木造寺院。歴史的なバーディン広場に隣接しています。',
    },
    history: {
      vi: 'Khởi công năm 1049 dưới triều vua Lý Thái Tông với tên Diên Hựu Tự. Kiến trúc gỗ tinh xảo cân bằng trên cột đá nguyên khối tạo nên biểu tượng độc bản của kiến trúc Phật giáo Việt Nam.',
      en: 'Built in 1049 under King Ly Thai Tong, its intricate timber shrine balances atop one stone column rising from Linh Chieu lotus pond.',
      zh: '始建於 1049 年李太宗時期，原名延祐寺，精湛木構懸於蓮池石柱之上，是越南佛教建築的絕美典範。',
      ja: '1049年にリー・タイ・トン帝が建立。蓮の池に立つ石柱の上に精巧な木造堂宇が乗る独創的な建築です。',
    },
    transitTip: {
      vi: 'Xe buýt điện E09 chạy qua phố Ông Ích Khiêm, hoặc xe buýt 09, 22A dừng tại phố Lê Hồng Phong.',
      en: 'Take green electric bus E09 to Ong Ich Khiem St, or bus 09 / 22A to Le Hong Phong.',
      zh: '可搭乘 E09 電動公車至翁益謙街，或 09、22A 路公車於黎鴻鋒街下車。',
      ja: '電気バスE09番または路線バス09・22A番でアクセス可能。ホアンキエム湖から車で約10分。',
    },
    image: ASSETS.onePillarPagoda,
    svgMotif: 'chua-mot-cot',
    mapX: 19,
    mapY: 64,
    lat: 21.0359,
    lng: 105.8336,
  },
  {
    id: 'pho-co',
    category: 'oldQuarter',
    name: {
      vi: 'Phố Cổ 36 Phố Phường & Ô Quan Chưởng',
      en: 'Hanoi Old Quarter & O Quan Chuong Gate',
      zh: '河內三十六行街與東河門',
      ja: 'ハノイ旧市街36通り・オークアンチュオン門',
    },
    district: {
      vi: 'Quận Hoàn Kiếm',
      en: 'Hoan Kiem District',
      zh: '還劍郡',
      ja: 'ホアンキエム区',
    },
    hours: {
      vi: 'Cả ngày (Chợ đêm T6–CN 19:00–23:00)',
      en: '24/7 (Night Market Fri–Sun 19:00–23:00)',
      zh: '全天開放（週五至週日夜市 19:00–23:00）',
      ja: '終日（金〜日ナイトマーケット 19:00–23:00）',
    },
    ticket: {
      vi: 'Miễn phí dạo phố',
      en: 'Free to explore',
      zh: '免費漫步',
      ja: '散策無料',
    },
    summary: {
      vi: 'Mê cung phố nghề truyền thống Hàng Bạc, Hàng Mã, Hàng Đào cùng cổng thành cổ kính còn sót lại từ thời Lê.',
      en: 'Historic artisan guild streets — Silver, Paper, Silk — crowned by the 18th-century Old East Gate and buzzing night market.',
      zh: '充滿銀器、紙藝與絲綢工坊的歷史街區，保留古色古香的東河門城樓與熱鬧非凡的週末夜市。',
      ja: '銀細工や絹織物など職人の名が残る迷宮のような街並みと、18世紀の面影を残す古い城門。',
    },
    history: {
      vi: 'Mỗi con phố bắt đầu bằng chữ “Hàng” ghi dấu một nghề thủ công trăm năm tuổi. Nhà ống mái ngói rêu phong xen lẫn quán cà phê ban công gỗ tạo nên nhịp sống riêng có của Hà Nội.',
      en: 'Each street prefixed with “Hang” preserves an old guild craft, lined with narrow tube houses, mossy tiled roofs, and lively street-side stalls.',
      zh: '每條以「Hang（行）」開頭的街道皆代表一種傳統工藝，窄長管屋、青苔瓦頂與街邊咖啡館交織出獨特風景。',
      ja: '通りの名に残る「ハン（行）」はかつての同業組合の名残。細長い町屋と木製バルコニーが続く活気ある地区です。',
    },
    transitTip: {
      vi: 'Thuận tiện nhất là đi bộ từ Hồ Hoàn Kiếm (3 phút) hoặc ngồi xe điện du lịch xanh chạy vòng quanh 36 phố.',
      en: 'Best explored on foot (3 min north of Hoan Kiem Lake) or aboard the silent Old Quarter electric shuttle.',
      zh: '從還劍湖向北步行僅需 3 分鐘，亦可搭乘老城區電動觀光接駁車。',
      ja: 'ホアンキエム湖から北へ徒歩3分。旧市街周遊の電動観光カートも手軽でおすすめです。',
    },
    svgMotif: 'pho-co',
    mapX: 52,
    mapY: 41,
    lat: 21.0361,
    lng: 105.8524,
  },
  {
    id: 'cau-long-bien',
    category: 'oldQuarter',
    name: {
      vi: 'Cầu Long Biên lịch sử',
      en: 'Historic Long Bien Bridge',
      zh: '歷史名橋龍編橋',
      ja: 'ロンビエン橋',
    },
    district: {
      vi: 'Hoàn Kiếm – Long Biên',
      en: 'Hoan Kiem – Long Bien',
      zh: '還劍郡－龍編郡',
      ja: 'ホアンキエム〜ロンビエン',
    },
    hours: {
      vi: 'Cả ngày (Đẹp nhất lúc bình minh & hoàng hôn)',
      en: '24/7 (Best at sunrise & golden hour)',
      zh: '全天開放（日出與黃昏最美）',
      ja: '終日（日の出と夕暮れがおすすめ）',
    },
    ticket: {
      vi: 'Miễn phí đi bộ / xe đạp',
      en: 'Free pedestrian walkway',
      zh: '行人免費通行',
      ja: '歩行・自転車無料',
    },
    summary: {
      vi: 'Cây cầu thép bắc qua sông Hồng từ năm 1902, chứng nhân lịch sử với lối đi bộ đón gió lộng và vườn chuối bãi giữa xanh mướt.',
      en: 'Completed in 1902 across the Red River, this cantilevered steel landmark offers breezy sunset walks and railway views.',
      zh: '1902 年建於紅河之上的百年鋼構鐵橋，如今保留人行步道與火車軌道，是欣賞日落與紅河沙洲的絕佳去處。',
      ja: '1902年完成の紅河に架かる鋼鉄の橋。線路脇の歩道から紅河と中州の絶景を望む夕暮れの名所です。',
    },
    history: {
      vi: 'Dài hơn 1.680m với 19 nhịp dầm thép uốn lượn như rồng bay. Du khách có thể đi bộ từ đầu cầu Trần Nhật Duật để ngắm tàu hỏa chạy qua và bãi giữa sông Hồng.',
      en: 'Spanning 1,680 meters across 19 steel spans, pedestrians walk alongside the active railway track high above the Red River.',
      zh: '全長超過 1,680 公尺，十九孔鋼桁架如巨龍臥波，旅客可沿陳日燏路橋頭散步上橋，近距離觀看火車駛過。',
      ja: '全長1,680mのトラス橋。現在も列車が走り、街の喧騒から離れたノスタルジックな散歩が楽しめます。',
    },
    transitTip: {
      vi: 'Đi bộ 10 phút từ Ô Quan Chưởng qua đường Trần Nhật Duật hoặc dừng xe buýt điểm trung chuyển Long Biên.',
      en: '10-min walk from O Quan Chuong Gate or arrive at Long Bien Bus Interchange just below the bridge ramp.',
      zh: '從東河門沿陳日燏街步行約 10 分鐘，或搭公車至龍編轉運站。',
      ja: 'オークアンチュオン門から徒歩約10分、またはロンビエン・バスターミナルすぐ。',
    },
    svgMotif: 'long-bien',
    mapX: 73,
    mapY: 31,
    lat: 21.0436,
    lng: 105.8597,
  },
  {
    id: 'chua-tran-quoc',
    category: 'spiritual',
    name: {
      vi: 'Chùa Trấn Quốc & Hồ Tây',
      en: 'Tran Quoc Pagoda & West Lake',
      zh: '鎮國寺與西湖',
      ja: '鎮国寺・タイ湖（西湖）',
    },
    district: {
      vi: 'Quận Tây Hồ',
      en: 'Tay Ho District',
      zh: '西湖郡',
      ja: 'タイホー区',
    },
    hours: {
      vi: '08:00 – 16:00',
      en: '08:00 – 16:00',
      zh: '08:00 – 16:00',
      ja: '08:00 – 16:00',
    },
    ticket: {
      vi: 'Miễn phí vào cổng',
      en: 'Free entry',
      zh: '免費入寺',
      ja: '参拝無料',
    },
    summary: {
      vi: 'Ngôi chùa cổ nhất Hà Nội với tuổi đời hơn 1.500 năm, tọa lạc trên bán đảo nhỏ vươn ra mặt nước mênh mông của Hồ Tây.',
      en: 'Hanoi’s oldest Buddhist pagoda (over 1,500 years old), set on a tranquil islet along West Lake’s lotus-lined shore.',
      zh: '擁有逾 1,500 年歷史的河內最古老佛寺，坐落於西湖東岸小半島，寶塔倒映湖光令人心曠神怡。',
      ja: '1,500年以上の歴史を持つハノイ最古の仏教寺院。広大なタイ湖に突き出た小島に紅色の仏塔がそびえます。',
    },
    history: {
      vi: 'Bảo tháp Lục Độ Đài Sen 11 tầng cao 15m rực rỡ dưới nắng chiều đường Thanh Niên — con đường lãng mạn bậc nhất nằm giữa Hồ Tây và Hồ Trúc Bạch.',
      en: 'Its 11-story lotus stupa glows warmly along Thanh Nien Causeway, the scenic tree-lined avenue dividing West Lake and Truc Bach Lake.',
      zh: '十一層六度蓮台寶塔在夕陽下熠熠生輝，連接西湖與竹帛湖的青年路更是河內最浪漫的林蔭大道。',
      ja: 'タイ湖とチュックバック湖を隔てる風光明媚なタインニエン通り沿いにあり、夕暮れ時の景色は格別です。',
    },
    transitTip: {
      vi: 'Xe buýt 33, 50, E09 dừng trên đường Thanh Niên; cách Phố Cổ khoảng 10 phút xe máy/Xanh SM.',
      en: 'Buses 33, 50, E09 stop right on Thanh Nien Street; 10 min by Xanh SM EV from the Old Quarter.',
      zh: '搭 33、50、E09 路公車於青年路下車；從老城區搭乘電動計程車約 10 分鐘。',
      ja: '路線バス33・50・E09番でタインニエン通り下車。旧市街からEVタクシーで約10分。',
    },
    svgMotif: 'tran-quoc',
    mapX: 34,
    mapY: 25,
    lat: 21.0479,
    lng: 105.8368,
  },
];

export const CUISINES: CuisineItem[] = [
  {
    id: 'pho-bo',
    name: {
      vi: 'Phở Bò Gia Truyền',
      en: 'Traditional Hanoi Beef Pho',
      zh: '河內傳統牛肉河粉',
      ja: 'ハノイ伝統牛肉フォー',
    },
    priceRange: '55.000 – 85.000đ',
    spots: {
      vi: '49 Bát Đàn · 10 Lý Quốc Sư · Phở Thìn 13 Lò Đúc',
      en: '49 Bat Dan · 10 Ly Quoc Su · Pho Thin 13 Lo Duc',
      zh: '49 Bat Dan · 10 Ly Quoc Su · Pho Thin 13 Lo Duc',
      ja: '49 バットダン · 10 リークオックスー · フォーティン13ロードゥック',
    },
    description: {
      vi: 'Nước dùng ninh xương 12 giờ cùng quế, hồi, thảo quả thơm lừng; bánh phở mềm mượt ăn kèm quẩy giòn.',
      en: 'Clear 12-hour bone broth infused with charred ginger, star anise, and cinnamon, served with tender beef and crispy quay.',
      zh: '以牛骨與八角、肉桂、烤薑慢熬 12 小時的清甜高湯，搭配滑嫩河粉、鮮牛肉與酥脆油條。',
      ja: '牛骨と八角・シナモン・焼き生姜を12時間煮込んだ澄んだスープに、滑らかな米麺と揚げパンを添えて。',
    },
    tasteNote: {
      vi: 'Thanh ngọt · Thơm vị thảo mộc',
      en: 'Delicate · Aromatic spices',
      zh: '清鮮甘甜 · 香料醇厚',
      ja: '澄んだ旨味 · ハーブ香る',
    },
    svgMotif: 'pho',
    mapX: 46,
    mapY: 48,
    lat: 21.0334,
    lng: 105.8466,
  },
  {
    id: 'bun-cha',
    name: {
      vi: 'Bún Chả Than Hoa',
      en: 'Charcoal-Grilled Bun Cha',
      zh: '炭烤豬肉米線 (Bun Cha)',
      ja: '炭火焼きブンチャ',
    },
    priceRange: '50.000 – 75.000đ',
    spots: {
      vi: '1 Hàng Mành · 74 Hàng Quạt · Bún chả Hương Liên',
      en: '1 Hang Manh · 74 Hang Quat · Huong Lien 24 Le Van Huu',
      zh: '1 Hang Manh · 74 Hang Quat · 香蓮米線 (24 Le Van Huu)',
      ja: '1 ハンマイン · 74 ハンクアット · フオンリエン (24 レヴァンフー)',
    },
    description: {
      vi: 'Chả viên và ba chỉ nướng xém trên than hoa thơm nức, thả trong bát nước mắm chua ngọt giòn đu đủ xanh.',
      en: 'Smoky charcoal-grilled pork patties and belly slices bathed in sweet-tangy fish sauce with pickled green papaya.',
      zh: '炭火現烤豬肉丸與五花肉香氣四溢，浸入微甜微酸的青木瓜魚露蘸汁，配米線與香草極為爽口。',
      ja: '炭火で香ばしく焼いたつくねと豚バラ肉を、青パパイヤ入りの甘酸っぱい特製タレにつけて味わうハノイ名物。',
    },
    tasteNote: {
      vi: 'Đậm khói than · Chua ngọt hài hòa',
      en: 'Smoky grill · Sweet & tangy',
      zh: '炭香濃郁 · 酸甜開胃',
      ja: '香ばしい炭火 · 甘酸っぱいタレ',
    },
    svgMotif: 'bun-cha',
    mapX: 48,
    mapY: 51,
    lat: 21.0322,
    lng: 105.8482,
  },
  {
    id: 'ca-phe-trung',
    name: {
      vi: 'Cà Phê Trứng Phố Cổ',
      en: 'Old Quarter Egg Coffee',
      zh: '老城經典雞蛋咖啡',
      ja: '旧市街エッグコーヒー',
    },
    priceRange: '35.000 – 55.000đ',
    spots: {
      vi: 'Cà phê Giảng 39 Nguyễn Hữu Huân · Đinh 13 Đinh Tiên Hoàng',
      en: 'Cafe Giang 39 Nguyen Huu Huan · Cafe Dinh 13 Dinh Tien Hoang',
      zh: 'Giang 咖啡 (39 Nguyen Huu Huan) · Dinh 咖啡 (13 Dinh Tien Hoang)',
      ja: 'カフェ・ザン (39 グエンフーフアン) · ディン (13 ディンティエンホアン)',
    },
    description: {
      vi: 'Phát minh năm 1946: lớp kem lòng đỏ đánh bông mịn như tiramisu phủ lên cốt phin Robusta đậm đà.',
      en: 'Invented in 1946: velvety whipped egg-yolk custard crowning bold Vietnamese Robusta drip coffee.',
      zh: '創立於 1946 年的河內傳奇飲品：綿密如提拉米蘇的蛋黃奶泡覆蓋在濃醇越式黑咖啡之上。',
      ja: '1946年誕生。濃厚なベトナムロブスタコーヒーに、カスタードのようにふわふわの卵黄クリームを重ねた逸品。',
    },
    tasteNote: {
      vi: 'Béo mịn · Đắng nhẹ hậu ngọt',
      en: 'Velvety custard · Rich roast',
      zh: '綿密絲滑 · 焦香微甘',
      ja: '濃厚クリーミー · ほろ苦さ',
    },
    svgMotif: 'ca-phe-trung',
    mapX: 57,
    mapY: 49,
    lat: 21.0338,
    lng: 105.8548,
  },
  {
    id: 'cha-ca',
    name: {
      vi: 'Chả Cá Lã Vọng',
      en: 'Turmeric Fish with Dill (Cha Ca)',
      zh: '古法薑黃蒔蘿煎魚鍋',
      ja: 'チャーカー（雷魚のターメリック炒め）',
    },
    priceRange: '150.000 – 220.000đ',
    spots: {
      vi: '14 Chả Cá · Chả cá Thăng Long 6B Đường Thành',
      en: '14 Cha Ca Street · Cha Ca Thang Long 6B Duong Thanh',
      zh: '14 Cha Ca 街 · 昇龍煎魚 (6B Duong Thanh)',
      ja: '14 チャーカー通り · チャーカー・タンロン (6B ドゥオンタイン)',
    },
    description: {
      vi: 'Cá lăng ướp nghệ riềng nướng than, xèo xèo trên chảo nóng ngập thì là, hành hoa và lạc rang giòn.',
      en: 'Turmeric-marinated hemibagrus fish sizzling tableside in a skillet heaped with fresh dill, scallions, and peanuts.',
      zh: '以薑黃與南薑醃製的魚塊在桌邊鐵鍋滋滋作響，鋪滿鮮翠蒔蘿與青蔥，佐花生米與米線享用。',
      ja: 'ターメリック漬けの川魚をたっぷりのディルとネギと一緒に卓上鍋で焼き上げ、ピーナッツと米麺でいただきます。',
    },
    tasteNote: {
      vi: 'Thơm nghệ & thì là · Bùi lạc rang',
      en: 'Fragrant dill · Tender fish',
      zh: '薑黃蒔蘿香 · 魚肉鮮嫩',
      ja: 'ディルとウコンの香り · ふっくら食感',
    },
    svgMotif: 'cha-ca',
    mapX: 44,
    mapY: 44,
    lat: 21.0351,
    lng: 105.8473,
  },
  {
    id: 'banh-cuon',
    name: {
      vi: 'Bánh Cuốn Nóng Thanh Trì',
      en: 'Steamed Rice Rolls (Banh Cuon)',
      zh: '清池現蒸薄皮腸粉',
      ja: 'バインクオン（蒸し春巻き）',
    },
    priceRange: '35.000 – 55.000đ',
    spots: {
      vi: 'Bánh cuốn Bà Hoành 66 Tô Hiến Thành · 14 Hàng Gà',
      en: 'Ba Hoanh 66 To Hien Thanh · 14 Hang Ga',
      zh: 'Ba Hoanh (66 To Hien Thanh) · 14 Hang Ga',
      ja: 'バーホアイン (66 トーヒエンタイン) · 14 ハンガー',
    },
    description: {
      vi: 'Lớp bột gạo tráng mỏng tang như lụa cuốn thịt băm mộc nhĩ, rắc hành phi vàng ruộm và chấm cùng chả quế.',
      en: 'Paper-thin steamed rice sheets rolled with minced pork and wood-ear mushroom, topped with crisp shallots.',
      zh: '現蒸如蟬翼般透亮的米漿薄皮，包裹木耳肉末與金黃油蔥酥，搭配肉桂火腿與清甜魚露。',
      ja: '極薄の米粉生地で挽肉ときくらげを巻き、カリカリの揚げエシャロットと特製ツユで味わう定番の朝食。',
    },
    tasteNote: {
      vi: 'Mềm mỏng · Thơm hành phi',
      en: 'Silky texture · Crispy shallots',
      zh: '滑嫩薄透 · 蔥香酥脆',
      ja: 'もちもち薄皮 · 香ばしい揚げネギ',
    },
    svgMotif: 'banh-cuon',
    mapX: 49,
    mapY: 66,
    lat: 21.0167,
    lng: 105.8495,
  },
  {
    id: 'com-vong',
    name: {
      vi: 'Cốm Làng Vòng & Kem Tràng Tiền',
      en: 'Vong Green Rice & Trang Tien Ice Cream',
      zh: '望村青米糕與長錢冰淇淋',
      ja: 'ヴォン村のコム＆チャンティエン・アイス',
    },
    priceRange: '20.000 – 60.000đ',
    spots: {
      vi: '11 Hàng Than (Bánh cốm) · 35 Tràng Tiền',
      en: '11 Hang Than (Green Rice Cake) · 35 Trang Tien',
      zh: '11 Hang Than（綠米糕）· 35 Trang Tien（長錢冰品）',
      ja: '11 ハンタン（コム菓子）· 35 チャンティエン（アイス）',
    },
    description: {
      vi: 'Hương vị mùa thu Hà Nội gói trong lá sen thơm dịu, bên cạnh cây kem cốm Tràng Tiền gắn bó nhiều thế hệ.',
      en: 'Fragrant young green rice flakes wrapped in lotus leaves — Hanoi’s autumn soul — plus iconic Trang Tien coconut & com ice cream.',
      zh: '以荷葉包裹的清香嫩青米，是河內秋日獨有的溫柔滋味；再配上一支世代相傳的長錢椰奶青米冰棒。',
      ja: '蓮の葉に包まれた若緑のもち米「コム」はハノイの秋の風物詩。創業1958年のチャンティエン・アイスも必食です。',
    },
    tasteNote: {
      vi: 'Thơm hương sen & sữa non',
      en: 'Lotus fragrance · Milky rice',
      zh: '荷葉清香 · 軟糯奶甜',
      ja: '蓮の香り · やさしい甘み',
    },
    svgMotif: 'com-vong',
    mapX: 62,
    mapY: 71,
    lat: 21.0247,
    lng: 105.8548,
  },
];

export const MAP_HUBS: MapHub[] = [
  {
    id: 'ga-ha-noi',
    name: {
      vi: 'Ga Hà Nội (Đường sắt)',
      en: 'Hanoi Railway Station',
      zh: '河內火車站',
      ja: 'ハノイ駅',
    },
    lines: {
      vi: 'Tuyến tàu Bắc–Nam & Sắp nối Metro số 3',
      en: 'North–South Rail & Metro Line 3 Terminal',
      zh: '南北鐵路與地鐵 3 號線終點',
      ja: '南北鉄道・メトロ3号線接続',
    },
    mapX: 45,
    mapY: 79,
    lat: 21.0245,
    lng: 105.8412,
  },
  {
    id: 'trung-chuyen-long-bien',
    name: {
      vi: 'Điểm trung chuyển Long Biên',
      en: 'Long Bien Bus Hub',
      zh: '龍編公車轉運站',
      ja: 'ロンビエン・バスハブ',
    },
    lines: {
      vi: 'Xe buýt 86 sân bay Nội Bài · E05 · E09 · 01',
      en: 'Airport Express 86 · Electric E05 / E09 · Bus 01',
      zh: '內排機場 86 號快線 · 電動公車 E05/E09',
      ja: 'ノイバイ空港バス86番 · 電気バスE05/E09',
    },
    mapX: 61,
    mapY: 36,
    lat: 21.0419,
    lng: 105.8492,
  },
];

export const TRANSIT_MODES: TransitMode[] = [
  {
    id: 'metro-bus',
    title: {
      vi: 'Metro & Xe buýt điện VinBus',
      en: 'Metro & VinBus Electric Bus',
      zh: '高架輕軌與電動公車',
      ja: '都市鉄道メトロ＆電気バス',
    },
    fare: {
      vi: '7.000 – 15.000đ / lượt',
      en: '7,000 – 15,000 VND / ride',
      zh: '7,000 – 15,000 越南盾 / 趟',
      ja: '7,000 – 15,000 VND / 回',
    },
    schedule: {
      vi: '05:30 – 22:00 (5–10 phút/chuyến)',
      en: '05:30 – 22:00 (Every 5–10 min)',
      zh: '05:30 – 22:00（約 5–10 分鐘一班）',
      ja: '05:30 – 22:00（5〜10分間隔）',
    },
    description: {
      vi: 'Xe buýt điện E05, E09 kết nối trực tiếp Hồ Hoàn Kiếm – Lăng Bác – Hồ Tây – Sân bay (tuyến 86). Có điều hòa, Wi-Fi miễn phí và thanh toán không tiền mặt.',
      en: 'Air-conditioned green buses (E05, E09) and Airport Express 86 link Hoan Kiem, Ba Dinh, and West Lake smoothly with cashless tap payment.',
      zh: '純電動冷氣公車 E05、E09 與機場 86 路快線串聯還劍湖、巴亭與西湖，支援刷卡感應付款。',
      ja: '冷房完備の電気バスE05・E09や空港急行86番が主要観光地を結び、キャッシュレス決済にも対応しています。',
    },
    routeExamples: {
      vi: 'Tuyến 86: Sân bay Nội Bài ↔ Bờ Hồ · Metro Nhổn – Ga Hà Nội / Cát Linh – Hà Đông',
      en: 'Bus 86: Noi Bai Airport ↔ Hoan Kiem · Metro Line 2A & 3',
      zh: '86 路：內排機場 ↔ 還劍湖 · 輕軌 2A 號與 3 號線',
      ja: '86番：ノイバイ空港 ↔ ホアンキエム湖 · メトロ2A・3号線',
    },
  },
  {
    id: 'ev-ride',
    title: {
      vi: 'Xanh SM (Taxi/Bike điện) & Grab',
      en: 'Xanh SM EV & Grab App',
      zh: 'Xanh SM 電動車與 Grab',
      ja: 'Xanh SM（EV配車）& Grab',
    },
    fare: {
      vi: '20.000 – 65.000đ trong nội đô',
      en: '20,000 – 65,000 VND central hops',
      zh: '市中心短程約 20,000 – 65,000 越南盾',
      ja: '中心部移動 20,000 – 65,000 VND目安',
    },
    schedule: {
      vi: 'Hoạt động 24/7, đón tận nơi sau 2–4 phút',
      en: '24/7 pickup within 2–4 minutes',
      zh: '24 小時營運，叫車約 2–4 分鐘抵達',
      ja: '24時間対応・配車後2〜4分で到着',
    },
    description: {
      vi: 'Di chuyển êm ái bằng xe điện VinFast màu xanh ngọc minh bạch giá cước ngay trên ứng dụng, rất tiện khi đi nhóm hoặc tránh nắng trưa.',
      en: 'Quiet, zero-emission VinFast electric cars and bikes with upfront app pricing — ideal for avoiding midday heat or late-night returns.',
      zh: '安靜舒適的青藍色電動車，價格透明公開，適合多人同行或避開中午烈日。',
      ja: '定額で安心な電気タクシー・バイク配車アプリ。日差しを避けたい日中やグループ移動に最適です。',
    },
    routeExamples: {
      vi: 'Hồ Hoàn Kiếm ↔ Văn Miếu (~8 phút) · Phố Cổ ↔ Hồ Tây (~10 phút)',
      en: 'Hoan Kiem ↔ Temple of Literature (~8 min) · Old Quarter ↔ West Lake (~10 min)',
      zh: '還劍湖 ↔ 文廟（約 8 分鐘）· 老城區 ↔ 西湖（約 10 分鐘）',
      ja: 'ホアンキエム湖 ↔ 文廟（約8分）· 旧市街 ↔ タイ湖（約10分）',
    },
  },
  {
    id: 'city-bus',
    title: {
      vi: 'Xe buýt 2 tầng City Tour',
      en: 'Hop-On Hop-Off Double Decker',
      zh: '雙層觀光巴士',
      ja: '2階建て周遊バス City Tour',
    },
    fare: {
      vi: '150.000đ (1 vòng) · 300.000đ (24 giờ)',
      en: '150,000 VND (Single) · 300,000 VND (24h)',
      zh: '150,000 越南盾（單圈）/ 300,000（24小時）',
      ja: '150,000 VND（1周）/ 300,000 VND（24時間）',
    },
    schedule: {
      vi: '09:00 – 17:30 & Chuyến đêm 19:30 – 21:00',
      en: '09:00 – 17:30 & Night Tour 19:30 – 21:00',
      zh: '09:00 – 17:30 與夜間觀光 19:30 – 21:00',
      ja: '09:00 – 17:30・ナイトツアー 19:30 – 21:00',
    },
    description: {
      vi: 'Tầng mui trần ngắm trọn Nhà hát Lớn, Cột Cờ Hà Nội, Lăng Bác, Chùa Trấn Quốc và Văn Miếu kèm thuyết minh đa ngôn ngữ.',
      en: 'Open-top panoramic loop connecting the Opera House, Flag Tower, Ba Dinh, Tran Quoc Pagoda, and Temple of Literature with multilingual audio.',
      zh: '敞篷上層飽覽河內大劇院、旗台、巴亭、鎮國寺與文廟，車上附設多語音導覽。',
      ja: 'オペラハウスや文廟、鎮国寺を結ぶオープントップバス。多言語音声ガイド付きで初訪問に最適です。',
    },
    routeExamples: {
      vi: 'Xuất phát: Quảng trường Đông Kinh Nghĩa Thục (Bờ Hồ) hoặc Nhà hát Lớn',
      en: 'Departs: Hoan Kiem Fountain Square or Hanoi Opera House',
      zh: '上車站：還劍湖噴泉廣場或河內大劇院',
      ja: '発着：ホアンキエム湖噴水広場 / ハノイ・オペラハウス',
    },
  },
  {
    id: 'walking-cyclo',
    title: {
      vi: 'Đi bộ Phố Cổ & Xích lô truyền thống',
      en: 'Heritage Walk & Traditional Cyclo',
      zh: '老城漫步與傳統三輪車',
      ja: '旧市街ウォーキング＆シクロ',
    },
    fare: {
      vi: 'Đi bộ miễn phí · Xích lô ~150.000đ/giờ',
      en: 'Walking Free · Cyclo ~150,000 VND/hr',
      zh: '步行免費 · 觀光三輪車約 150,000 越南盾/小時',
      ja: '徒歩無料 · シクロ約150,000 VND/時間',
    },
    schedule: {
      vi: 'Phố đi bộ: 19:00 T6 – 24:00 CN',
      en: 'Pedestrian Zone: Fri 19:00 – Sun 24:00',
      zh: '週末步行街：週五 19:00 – 週日 24:00',
      ja: '歩行者天国：金曜19:00 〜 日曜24:00',
    },
    description: {
      vi: 'Quanh Hồ Hoàn Kiếm dài 1,7 km bằng phẳng rất dễ đi bộ. Thong thả ngồi xích lô qua các ngõ nhỏ Phố Cổ giúp cảm nhận trọn vẹn nhịp sống chậm.',
      en: 'The flat 1.7 km lakeside loop is effortless on foot; traditional cyclos offer a relaxed pace through shaded French Quarter avenues.',
      zh: '環繞還劍湖僅 1.7 公里平緩好走；搭乘人力三輪車穿行法國區林蔭道與老巷，更能體驗悠閒步調。',
      ja: 'ホアンキエム湖1周は約1.7kmの平坦な遊歩道。伝統的な三輪自転車シクロでのんびり旧市街巡りも人気です。',
    },
    routeExamples: {
      vi: 'Cầu Thê Húc → Phố Đinh Lễ → Nhà thờ Lớn → Phố Tạ Hiện',
      en: 'The Huc Bridge → Dinh Le Book St → St. Joseph’s Cathedral → Ta Hien',
      zh: '棲旭橋 → 丁禮書街 → 聖若瑟大教堂 → 謝現街',
      ja: 'テーフック橋 → ディンレー書店街 → 大教会 → ターヒエン通り',
    },
  },
];

export const ITINERARY_STEPS: ItineraryStep[] = [
  {
    time: '07:30',
    landmarkId: 'hoan-kiem',
    title: {
      vi: 'Bình minh Hồ Gươm & Phở sáng',
      en: 'Sunrise Walk at Hoan Kiem & Beef Pho',
      zh: '還劍湖晨曦散步與牛肉河粉早餐',
      ja: 'ホアンキエム湖の朝散歩＆フォー朝食',
    },
    detail: {
      vi: 'Đi bộ qua cầu Thê Húc, ghé Đền Ngọc Sơn và thưởng thức bát Phở Bò nóng hổi trên phố Bát Đàn.',
      en: 'Cross The Huc Bridge to Ngoc Son Temple, then enjoy steaming beef pho along Bat Dan Street.',
      zh: '走過棲旭橋參訪玉山祠，再到八壇街品嚐熱騰騰的傳統牛肉河粉。',
      ja: 'テーフック橋を渡り玉山祠へ。その後バットダン通りで熱々の牛肉フォーを堪能。',
    },
  },
  {
    time: '09:30',
    landmarkId: 'chua-mot-cot',
    title: {
      vi: 'Quảng trường Ba Đình & Chùa Một Cột',
      en: 'Ba Dinh Square & One Pillar Pagoda',
      zh: '巴亭廣場與一柱寺',
      ja: 'バーディン広場＆一柱寺',
    },
    detail: {
      vi: 'Bắt xe buýt điện E09 tới khu di tích Ba Đình rợp bóng tre xanh và sen hồng.',
      en: 'Hop on electric bus E09 to explore One Pillar Pagoda rising above blooming lotus waters.',
      zh: '搭乘 E09 電動公車前往巴亭景區，欣賞蓮池中亭立的千年一柱寺。',
      ja: '電気バスE09番でバーディン地区へ。蓮池に浮かぶ一柱寺を見学。',
    },
  },
  {
    time: '12:00',
    landmarkId: 'van-mieu',
    title: {
      vi: 'Văn Miếu – Quốc Tử Giám & Bún chả',
      en: 'Temple of Literature & Bun Cha Lunch',
      zh: '文廟國子監與炭烤肉米線午餐',
      ja: '文廟・国子監＆ブンチャランチ',
    },
    detail: {
      vi: 'Chiêm ngưỡng Khuê Văn Các, 82 bia Tiến sĩ rồi dùng bữa Bún Chả than hoa thơm nức gần phố Hàng Mành.',
      en: 'Admire Khue Van Cac pavilion and stone steles before savoring smoky Bun Cha for lunch.',
      zh: '參觀奎文閣與進士龜碑後，品嚐炭烤豬肉米線佐清脆青木瓜蘸汁。',
      ja: '奎文閣と石碑群を鑑賞したあと、ランチは香ばしい炭火焼きブンチャ。',
    },
  },
  {
    time: '15:30',
    landmarkId: 'chua-tran-quoc',
    title: {
      vi: 'Cà phê Trứng & Hoàng hôn Hồ Tây',
      en: 'Egg Coffee Break & West Lake Sunset',
      zh: '老城雞蛋咖啡與西湖鎮國寺日落',
      ja: 'エッグコーヒー＆タイ湖の夕暮れ',
    },
    detail: {
      vi: 'Thưởng thức Cà Phê Trứng béo mịn rồi ra đường Thanh Niên ngắm nắng chiều trên Chùa Trấn Quốc.',
      en: 'Sip velvety egg coffee before heading to Tran Quoc Pagoda as golden sunlight meets West Lake.',
      zh: '先來一杯香濃雞蛋咖啡，再沿青年路前往鎮國寺欣賞絕美西湖落日。',
      ja: '濃厚なエッグコーヒーで一息ついたら、タインニエン通りを抜け鎮国寺で黄金色の夕日を鑑賞。',
    },
  },
  {
    time: '18:30',
    landmarkId: 'pho-co',
    title: {
      vi: 'Phố Cổ về đêm & Cầu Long Biên',
      en: 'Old Quarter Evening & Long Bien Breeze',
      zh: '三十六行街夜遊與龍編橋晚風',
      ja: '旧市街ナイトマーケット＆ロンビエン橋',
    },
    detail: {
      vi: 'Dạo chợ đêm Hàng Đào, ăn kem Tràng Tiền hoặc ngắm ánh đèn sông Hồng từ cầu Long Biên.',
      en: 'Stroll the lively Old Quarter night lanes and taste Trang Tien ice cream under warm lantern lights.',
      zh: '漫步熱鬧的還劍夜市、品嚐長錢冰棒，感受千年古城夜色魅力。',
      ja: '旧市街の夜市やチャンティエン・アイスを楽しみ、ライトアップされたハノイの夜を満喫。',
    },
  },
];

export const TRAVEL_TIPS: Record<Language, string[]> = {
  vi: [
    'Mùa đẹp nhất: Tháng 9 – 11 (thu Hà Nội nắng vàng se lạnh) và tháng 3 – 4.',
    'Chuẩn bị trang phục kín đáo (qua gối, có tay áo) khi vào Chùa Một Cột, Văn Miếu, Chùa Trấn Quốc.',
    'Mang theo tiền mặt mệnh giá nhỏ (10.000–50.000đ) để mua trà đá, cốm, vé xe buýt hoặc quà vặt phố cổ.',
    'Tải ứng dụng BusMap Hà Nội & Xanh SM để tra tuyến xe buýt theo thời gian thực.',
  ],
  en: [
    'Best seasons: Sept–Nov (crisp golden Hanoi autumn) and March–April.',
    'Wear modest attire covering shoulders and knees when entering temples and pagodas.',
    'Carry small VND notes (10k–50k) for street snacks, egg coffee, and local markets.',
    'Use BusMap Hanoi & Xanh SM apps for live bus arrivals and transparent EV rides.',
  ],
  zh: [
    '最佳旅遊季節：9–11 月（秋高氣爽金陽）及 3–4 月。',
    '進入文廟、鎮國寺、一柱寺等古蹟請穿著過膝褲裙與有袖上衣以示尊重。',
    '建議隨身攜帶小額越南盾現金（1 萬至 5 萬盾），方便購買街頭小吃與門票。',
    '建議下載 BusMap Hanoi 與 Xanh SM 應用程式，即時查詢公車與電動車。',
  ],
  ja: [
    'ベストシーズン：9〜11月（爽やかな秋晴れ）と3〜4月。',
    '文廟や寺院に入る際は、肩や膝が隠れる落ち着いた服装を心がけましょう。',
    '屋台や旧市街での買い物には、少額紙幣（1万〜5万ドン札）があると便利です。',
    'BusMap HanoiやXanh SMアプリを入れておくと市内移動が格段にスムーズです。',
  ],
};

export const GAME_STATIONS: GameStation[] = [
  {
    id: 'st-hoan-kiem',
    landmarkId: 'hoan-kiem',
    name: {
      vi: 'Hồ Hoàn Kiếm',
      en: 'Hoan Kiem Lake',
      zh: '還劍湖',
      ja: 'ホアンキエム湖',
    },
    stampTitle: {
      vi: 'Dấu ấn Tháp Rùa',
      en: 'Turtle Tower Stamp',
      zh: '龜塔印章',
      ja: '亀の塔スタンプ',
    },
    pose: 'photo',
    x: 540,
    y: 320,
    color: '#D94C82',
    dialogue: {
      vi: 'Chào mừng đến trái tim của Hà Nội! Chiếc cầu đỏ rực kia là Cầu Thê Húc — nghĩa là “nơi đậu ánh sáng mặt trời buổi sớm”.',
      en: 'Welcome to the heart of Hanoi! That scarlet wooden bridge is The Huc Bridge — meaning “Perch of the Morning Sunlight”.',
      zh: '歡迎來到河內之心！那座朱紅色的木橋就是棲旭橋，意為「晨光棲息之處」。',
      ja: 'ハノイの中心へようこそ！あの赤い木橋はテーフック橋、「朝日が宿る場所」という意味なんですよ。',
    },
    question: {
      vi: 'Tên gọi “Hoàn Kiếm” gắn với truyền thuyết vị vua nào trả gươm thần?',
      en: 'Which emperor returned the magical sword in the legend of Hoan Kiem Lake?',
      zh: '「還劍湖」的傳說與哪位皇帝歸還神劍有關？',
      ja: 'ホアンキエム湖の「還剣」伝説はどの皇帝に由来しますか？',
    },
    options: {
      vi: ['Vua Lý Thái Tổ', 'Vua Lê Thái Tổ (Lê Lợi)', 'Vua Quang Trung'],
      en: ['Emperor Ly Thai To', 'Emperor Le Loi', 'Emperor Quang Trung'],
      zh: ['李太祖', '黎太祖（黎利）', '光中皇帝'],
      ja: ['リー・タイ・トン帝', 'レ・ロイ（黎太祖）', 'クアン・チュン帝'],
    },
    correctIndex: 1,
  },
  {
    id: 'st-van-mieu',
    landmarkId: 'van-mieu',
    name: {
      vi: 'Văn Miếu',
      en: 'Temple of Literature',
      zh: '文廟國子監',
      ja: '文廟・国子監',
    },
    stampTitle: {
      vi: 'Dấu ấn Khuê Văn Các',
      en: 'Khue Van Cac Stamp',
      zh: '奎文閣印章',
      ja: '奎文閣スタンプ',
    },
    pose: 'guiding',
    x: 380,
    y: 455,
    color: '#C2410C',
    dialogue: {
      vi: 'Đây là Quốc Tử Giám — trường đại học đầu tiên của Việt Nam thành lập từ năm 1076! Cửa sổ tròn của Khuê Văn Các tượng trưng cho sao Khuê tỏa sáng.',
      en: 'Here stands Vietnam’s first university! Khue Van Cac’s circular window symbolizes the brilliance of scholarly literature.',
      zh: '這裡是越南第一所大學國子監！奎文閣的圓窗象徵著文昌星的光芒。',
      ja: 'ここはベトナム最古の大学跡！奎文閣の丸い窓は学問の星が輝く姿を象徴しています。',
    },
    question: {
      vi: '82 tấm bia Tiến sĩ tại Văn Miếu được đặt trên lưng linh vật nào?',
      en: 'What sacred animal supports the 82 stone Doctoral Steles at Van Mieu?',
      zh: '文廟的 82 座進士碑馱在哪種靈獸背上？',
      ja: '文廟にある82基の石碑はどの霊獣の背中に載っていますか？',
    },
    options: {
      vi: ['Rùa đá', 'Rồng đá', 'Hạc đá'],
      en: ['Stone Tortoise', 'Stone Dragon', 'Stone Crane'],
      zh: ['石龜', '石龍', '石鶴'],
      ja: ['石の亀', '石の龍', '石の鶴'],
    },
    correctIndex: 0,
  },
  {
    id: 'st-mot-cot',
    landmarkId: 'chua-mot-cot',
    name: {
      vi: 'Chùa Một Cột',
      en: 'One Pillar Pagoda',
      zh: '一柱寺',
      ja: '一柱寺',
    },
    stampTitle: {
      vi: 'Dấu ấn Liên Hoa Đài',
      en: 'Lotus Shrine Stamp',
      zh: '蓮台印章',
      ja: '蓮華堂スタンプ',
    },
    pose: 'greeting',
    x: 195,
    y: 355,
    color: '#0D9488',
    dialogue: {
      vi: 'Ngôi chùa nhỏ nhắn này vươn lên trên một trụ đá duy nhất giữa hồ sen, phỏng theo dáng hoa sen thanh khiết trong giấc mơ của vua Lý Thái Tông.',
      en: 'Built on a single stone pillar in a lotus pond, this shrine mirrors a lotus blossom from King Ly Thai Tong’s dream.',
      zh: '這座精緻木剎建於蓮池單柱之上，靈感來自李太宗夢中盛開的潔淨蓮花。',
      ja: '一本の石柱の上に建つこのお堂は、リー・タイ・トン帝が夢に見た清らかな蓮の花を模しています。',
    },
    question: {
      vi: 'Kiến trúc Chùa Một Cột mô phỏng loài hoa biểu tượng nào?',
      en: 'Which symbolic flower inspired the architecture of One Pillar Pagoda?',
      zh: '一柱寺的建築造型模仿哪種象徵性花卉？',
      ja: '一柱寺の建築はどの花の姿を模していますか？',
    },
    options: {
      vi: ['Hoa đào', 'Hoa sen', 'Hoa cúc'],
      en: ['Peach Blossom', 'Lotus Flower', 'Chrysanthemum'],
      zh: ['桃花', '蓮花', '菊花'],
      ja: ['桃の花', '蓮の花', '菊の花'],
    },
    correctIndex: 1,
  },
  {
    id: 'st-pho-co',
    landmarkId: 'pho-co',
    name: {
      vi: 'Phố Cổ & Phở',
      en: 'Old Quarter & Pho',
      zh: '三十六行街與河粉',
      ja: '旧市街＆フォー',
    },
    stampTitle: {
      vi: 'Dấu ấn 36 Phố Phường',
      en: '36 Guild Streets Stamp',
      zh: '三十六街印章',
      ja: '36通りスタンプ',
    },
    pose: 'eating',
    x: 495,
    y: 235,
    color: '#B45309',
    dialogue: {
      vi: 'Thơm nức mùi quế hồi và chả nướng than hoa! Đi dạo 36 phố phường mà chưa ăn Phở bò với Cà phê trứng là thiếu sót lớn lắm đó.',
      en: 'Smell that star anise broth and charcoal grill! Exploring the 36 Old Streets isn’t complete without beef Pho and Egg Coffee.',
      zh: '八角與炭火的香氣撲鼻而來！走進三十六行街一定要品嚐一碗道地牛肉河粉與雞蛋咖啡。',
      ja: '八角と炭火のいい香り！旧市街36通りを歩いたら、牛肉フォーとエッグコーヒーは欠かせません。',
    },
    question: {
      vi: 'Món Cà phê Trứng trứ danh của Hà Nội được sáng tạo vào năm nào?',
      en: 'In what year was Hanoi’s famous Egg Coffee invented?',
      zh: '河內著名的「雞蛋咖啡」創始於哪一年？',
      ja: 'ハノイ名物のエッグコーヒーは何年に考案されましたか？',
    },
    options: {
      vi: ['1946', '1975', '1992'],
      en: ['1946', '1975', '1992'],
      zh: ['1946年', '1975年', '1992年'],
      ja: ['1946年', '1975年', '1992年'],
    },
    correctIndex: 0,
  },
  {
    id: 'st-long-bien',
    landmarkId: 'cau-long-bien',
    name: {
      vi: 'Cầu Long Biên',
      en: 'Long Bien Bridge',
      zh: '龍編橋',
      ja: 'ロンビエン橋',
    },
    stampTitle: {
      vi: 'Dấu ấn Nhịp Cầu Sông Hồng',
      en: 'Red River Bridge Stamp',
      zh: '紅河鐵橋印章',
      ja: '紅河鉄橋スタンプ',
    },
    pose: 'photo',
    x: 730,
    y: 175,
    color: '#9A3412',
    dialogue: {
      vi: 'Đứng trên nhịp cầu thép hơn 120 năm tuổi này đón gió sông Hồng, bạn sẽ thấy đoàn tàu hỏa lướt qua ngay bên cạnh!',
      en: 'Standing on this 120-year-old steel bridge above the Red River, you can feel the breeze and watch trains pass right beside you!',
      zh: '站在這座擁有百餘年歷史的鋼橋上迎著紅河微風，還能看見火車從身旁緩緩駛過！',
      ja: '120年以上の歴史を持つこの鉄橋の上では、紅河の涼しい風とともにすぐ横を通る列車を見ることができます！',
    },
    question: {
      vi: 'Cầu Long Biên bắc qua con sông lớn nào của miền Bắc?',
      en: 'Which major northern river does Long Bien Bridge cross?',
      zh: '龍編橋橫跨越南北部的哪一條大河？',
      ja: 'ロンビエン橋はベトナム北部のどの大河に架かっていますか？',
    },
    options: {
      vi: ['Sông Tô Lịch', 'Sông Hồng', 'Sông Hương'],
      en: ['To Lich River', 'Red River (Song Hong)', 'Perfume River'],
      zh: ['蘇瀝江', '紅河', '香江'],
      ja: ['トーリック川', '紅河（ソンホン）', 'フォン川'],
    },
    correctIndex: 1,
  },
  {
    id: 'st-tran-quoc',
    landmarkId: 'chua-tran-quoc',
    name: {
      vi: 'Chùa Trấn Quốc',
      en: 'Tran Quoc Pagoda',
      zh: '鎮國寺',
      ja: '鎮国寺',
    },
    stampTitle: {
      vi: 'Dấu ấn Bảo Tháp Hồ Tây',
      en: 'West Lake Pagoda Stamp',
      zh: '西湖寶塔印章',
      ja: 'タイ湖仏塔スタンプ',
    },
    pose: 'greeting',
    x: 335,
    y: 145,
    color: '#0369A1',
    dialogue: {
      vi: 'Chào mừng tới ngôi chùa cổ nhất Hà Nội bên bờ Hồ Tây lộng gió! Hoàng hôn buông xuống bảo tháp đỏ nơi đây đẹp như tranh thủy mặc.',
      en: 'Welcome to Hanoi’s oldest pagoda on breezy West Lake! At sunset, the crimson stupa glows over the water.',
      zh: '歡迎來到微風徐徐的西湖畔最古老佛寺！夕陽映照下的紅磚寶塔美如畫卷。',
      ja: 'タイ湖のほとりに佇むハノイ最古の寺院へようこそ！夕暮れに染まる赤い仏塔は息をのむ美しさです。',
    },
    question: {
      vi: 'Chùa Trấn Quốc nằm trên đường Thanh Niên giữa Hồ Tây và hồ nào?',
      en: 'Thanh Nien Road separates West Lake from which neighboring lake?',
      zh: '青年路將西湖與哪一座鄰近湖泊分隔開來？',
      ja: 'タインニエン通りはタイ湖とどの湖の間を通っていますか？',
    },
    options: {
      vi: ['Hồ Trúc Bạch', 'Hồ Bảy Mẫu', 'Hồ Thiền Quang'],
      en: ['Truc Bach Lake', 'Bay Mau Lake', 'Thien Quang Lake'],
      zh: ['竹帛湖', '七畝湖', '禪光湖'],
      ja: ['チュックバック湖', 'バイマウ湖', 'ティエンクアン湖'],
    },
    correctIndex: 0,
  },
];
