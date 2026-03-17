export const charValues: Record<string, number> = {
  'あ':18,'い':5,'う':19,'え':43,'お':40,
  'か':25,'き':29,'く':11,'け':35,'こ':16,
  'さ':28,'し':23,'す':21,'せ':36,'そ':30,
  'た':26,'ち':27,'つ':44,'て':9,'と':17,
  'な':14,'に':32,'ぬ':39,'ね':46,'の':20,
  'は':42,'ひ':1,'ふ':2,'へ':22,'ほ':47,
  'ま':6,'み':3,'む':13,'め':10,'も':33,
  'や':15,'ゆ':37,'よ':4,'ら':31,'り':8,
  'ぁ':18,'ぃ':5,'ぅ':19,'ぇ':43,'ぉ':40,
  'っ':44,'ゃ':15,'ゅ':37,'ょ':4,
  'る':12,'れ':24,'ろ':34,'わ':7,'ん':48,
};
export const dakutenMap: Record<string, string> = {
  'が':'か','ぎ':'き','ぐ':'く','げ':'け','ご':'こ',
  'ざ':'さ','じ':'し','ず':'す','ぜ':'せ','ぞ':'そ',
  'だ':'た','ぢ':'ち','づ':'つ','で':'て','ど':'と',
  'ば':'は','び':'ひ','ぶ':'ふ','べ':'へ','ぼ':'ほ',
};
export const handakutenMap: Record<string, string> = {
  'ぱ':'は','ぴ':'ひ','ぷ':'ふ','ぺ':'へ','ぽ':'ほ',
};
export function calculateNumber(inputName: string): number | null {
  const cleanName = [...inputName].filter(ch => charValues[ch]!==undefined || dakutenMap[ch]!==undefined || handakutenMap[ch]!==undefined);
  if (!cleanName.length) return null;
  let total = 0;
  for (const char of cleanName) {
    if (dakutenMap[char]) total -= charValues[dakutenMap[char]] ?? 0;
    else if (handakutenMap[char]) total += charValues[handakutenMap[char]] ?? 0;
    else total += charValues[char] ?? 0;
  }
  total = Math.abs(total);
  while (total >= 10) {
    total = total.toString().split('').map(Number).reduce((a,b)=>a+b,0);
  }
  return total;
}
export function isValidInput(str: string): boolean {
  return str.length > 0 && [...str].some(ch => charValues[ch]!==undefined || dakutenMap[ch]!==undefined || handakutenMap[ch]!==undefined);
}
