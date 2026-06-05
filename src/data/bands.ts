import type { Band } from '../types'

/** 成员图片路径：public/members/{乐队id}/{成员名}.png */
export const memberImage = (bandId: string, memberName: string) =>
  `/members/${encodeURIComponent(bandId)}/${encodeURIComponent(memberName)}.png`

const m = (bandId: string, name: string) => ({
  name,
  image: memberImage(bandId, name),
})

export const bands: Band[] = [
  {
    id: 'poppinparty',
    name: "Poppin'Party",
    logo: "Poppin'Party",
    members: [
      m('poppinparty', '户山香澄'),
      m('poppinparty', '山吹沙绫'),
      m('poppinparty', '花园多惠'),
      m('poppinparty', '牛込里美'),
      m('poppinparty', '市谷有咲'),
    ],
  },
  {
    id: 'afterglow',
    name: 'Afterglow',
    logo: 'Afterglow',
    members: [
      m('afterglow', '宇田川巴'),
      m('afterglow', '青叶摩卡'),
      m('afterglow', '美竹兰'),
      m('afterglow', '上原绯玛丽'),
      m('afterglow', '羽泽鸫'),
    ],
  },
  {
    id: 'pastelpalettes',
    name: 'Pastel*Palettes',
    logo: 'Pastel*Palettes',
    members: [
      m('pastelpalettes', '丸山彩'),
      m('pastelpalettes', '冰川日菜'),
      m('pastelpalettes', '白鹭千圣'),
      m('pastelpalettes', '大和麻弥'),
      m('pastelpalettes', '若宫伊芙'),
    ],
  },
  {
    id: 'roselia',
    name: 'Roselia',
    logo: 'Roselia',
    members: [
      m('roselia', '凑友希那'),
      m('roselia', '冰川纱夜'),
      m('roselia', '今井莉莎'),
      m('roselia', '宇田川亚子'),
      m('roselia', '白金燐子'),
    ],
  },
  {
    id: 'hhw',
    name: 'Hello, Happy World!',
    logo: 'Hello, Happy World!',
    members: [
      m('hhw', '弦卷心'),
      m('hhw', '濑田薰'),
      m('hhw', '北泽育美'),
      m('hhw', '松原花音'),
      m('hhw', '奥泽美咲'),
    ],
  },

  {
    id: 'ras',
    name: 'RAISE A SUILEN',
    logo: 'RAISE A SUILEN',
    members: [
      m('ras', '和奏瑞依'),
      m('ras', '朝日六花'),
      m('ras', '佐藤益木'),
      m('ras', '珠手知由'),
      m('ras', '鳰原令王那'),
    ],
  },
  {
    id: 'morfonica',
    name: 'Morfonica',
    logo: 'Morfonica',
    members: [
      m('morfonica', '仓田真白'),
      m('morfonica', '桐谷透子'),
      m('morfonica', '广町七深'),
      m('morfonica', '二叶筑紫'),
      m('morfonica', '八潮瑠唯'),
    ],
  },
  {
    id: 'mygo',
    name: 'MyGO!!!!!',
    logo: 'MyGO!!!!!',
    members: [
      m('mygo', '高松灯'),
      m('mygo', '千早爱音'),
      m('mygo', '要乐奈'),
      m('mygo', '长崎爽世'),
      m('mygo', '椎名立希'),
    ],
  },
  {
    id: 'avemujica',
    name: 'Ave Mujica',
    logo: 'Ave Mujica',
    members: [
      m('avemujica', '三角初华'),
      m('avemujica', '若叶睦'),
      m('avemujica', '八幡海铃'),
      m('avemujica', '祐天寺若麦'),
      m('avemujica', '丰川祥子'),
    ],
  },
  {
    id: '梦限大 MewType',
    name: '梦限大 MewType',
    logo: '梦限大 MewType',
    members: [
      m('梦限大 MewType', '仲町阿拉蕾'),
      m('梦限大 MewType', '峰月律'),
      m('梦限大 MewType', '藤都子'),
      m('梦限大 MewType', '千石由乃'),
      m('梦限大 MewType', '宮永野乃花'),
    ],
  },
  {
    id: 'millsage',
    name: 'millsage',
    logo: 'millsage',
    members: [
      m('millsage', '琴平凪'),
      m('millsage', '滨崎茉幌'),
      m('millsage', '汐见萤'),
      m('millsage', '和泉朋花'),
      m('millsage', '伊泽枣'),
    ],
  },
  {
    id: '一家 Dumb Rock!',
    name: '一家 Dumb Rock!',
    logo: '一家 Dumb Rock!',
    members: [
      m('一家 Dumb Rock!', '矢仓蓬咲'),
      m('一家 Dumb Rock!', '梅里千樱梨'),
      m('一家 Dumb Rock!', '须贺蕾叶'),
      m('一家 Dumb Rock!', '四宫宁月'),
      m('一家 Dumb Rock!', '马桥心玖'),
    ],
  },
]

export const initialSelections = (): Record<string, string | null> =>
  Object.fromEntries(bands.map((band) => [band.id, null]))
