// Interface strings for the three locales. Only the homepage is translated for now;
// inner pages link back to English.
export const t = {
  en: {
    duty: 'Brokers on duty', call: 'Call', email: 'Email', request: 'Request a charter',
    nav: ['Private jets', 'Helicopters', 'Empty legs', 'Membership', 'Hotels & cars', 'Routes', 'Chauffeur'], chauffeur: 'Chauffeur',
    footer: 'Independent private jet and helicopter charter broker, London. We own no aircraft. Every flight is operated by a licensed air carrier we have vetted for the trip.',
    legal: 'acts as an agent for the charterer and is not an air carrier or operator.',
    menu: 'Open menu',
  },
  'zh-HK': {
    duty: '顧問當值中', call: '致電', email: '電郵', request: '包機查詢',
    nav: ['私人飛機', '直升機', '空載航班', '會籍', '酒店及座駕', '航線', '專車接送'], chauffeur: '預約專車',
    footer: '倫敦獨立私人飛機及直升機包機經紀。我們不擁有任何飛機，每一班航班均由我們為該行程審核的持牌航空承運人執飛。',
    legal: '以包機人代理身份行事，並非航空承運人或營運商。',
    menu: '開啟選單',
  },
  'zh-CN': {
    duty: '顾问当值中', call: '致电', email: '电邮', request: '包机咨询',
    nav: ['私人飞机', '直升机', '空载航班', '会籍', '酒店及座驾', '航线', '专车接送'], chauffeur: '预约专车',
    footer: '伦敦独立私人飞机及直升机包机经纪。我们不拥有任何飞机，每一班航班均由我们为该行程审核的持牌航空承运人执飞。',
    legal: '以包机人代理身份行事，并非航空承运人或运营商。',
    menu: '打开菜单',
  },
} as const;
export type Lang = keyof typeof t;
