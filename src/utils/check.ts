
import lodash from 'lodash'
export const checkAddress = (rule: any, value: any, callback: any) => {

  if (lodash.isEmpty(value)) {
    callback(new Error('Please input the password again'));
  } else {
    callback();
  }
};

//两个json数据对比取出不同的数据，返回一个新的json数据，细化到基础数据类型
export const compareJson = (oldJson: any, newJson: any) => {
  let result: any = {};
  for (let key in oldJson) {
    if (oldJson[key] !== newJson[key]) {
      if (typeof oldJson[key] === 'object') {
        result[key] = compareJson(oldJson[key], newJson[key]);
      } else {
        result[key] = newJson[key];
      }
    }
  }
  return result;
}