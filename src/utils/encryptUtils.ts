import SMCrypoto from 'sm-crypto';

const sm3 = SMCrypoto.sm3;
const sm2 = SMCrypoto.sm2;
const sm4 = SMCrypoto.sm4;
//加密算法这里兼容后台JAVA的BC库，加密的数据需要加04传递给后台，后台返回的加密数据需要去04解密
const cipherMode = 1; // 1 - C1C3C2，0 - C1C2C3，默认为1
const sm4Padding = 'pkcs#5'; // 1 - PKCS7Padding，0 - NoPadding，默认为1
const encryptSM3 = (data: string): string => {
  return sm3(data);
};

const encryptSM2ByKey = (data: string, publicKey: string): string => {
  let encrydata = sm2.doEncrypt(data, publicKey, cipherMode);
  return `04${encrydata}`;
};
const decryptSM2ByKey = (data: string, privateKey: string): string => {
  if (data.slice(0, 2) == '04') {
    data = data.substring(2);
  }
  return sm2.doDecrypt(data, privateKey, cipherMode);
};

const encryptSM4key = (data: string): string => {
  let encrydata = sm2.doEncrypt(data,  import.meta.env.VITE_PUBLIC_KEY, cipherMode);
  return `04${encrydata}`;
};

const decryptSM4 = (data: string, key: string): string => {
  return sm4.decrypt(data, key, { padding: sm4Padding });
};
const encryptSM4 = (data: string, key: string): string => {
  return sm4.encrypt(data, key, { padding: sm4Padding });
};
const genRanHex = (size: number) =>
  [...Array(size)]
    .map(() => Math.floor(Math.random() * 16).toString(16))
    .join('');
//随机生成SM4密钥的方法
const generateSM4Key = (): string => {
  //随机生成32位的16进制字符串
  return genRanHex(32);
};
export {
  encryptSM3,
  decryptSM4,
  encryptSM4,
  generateSM4Key,
  encryptSM4key,
  encryptSM2ByKey,
  decryptSM2ByKey,
};
