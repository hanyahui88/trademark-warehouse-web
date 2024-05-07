// 省市区按照拼音排序分类
export function pinyinSort(dataList, name) {
  let pinyin = require("js-pinyin");
  pinyin.setOptions({ checkPolyphone: false, charCase: 0 });
  // let FristPin = ["A", "B", "C", "D", "E", "F", "G", "H", "I","J", "K", "L", "M", "N", "O","P", "Q", "R", "S", "T","U","V", "W", "X", "Y", "Z"];
  let pinList = {
    AToG: ["A", "B", "C", "D", "E", "F", "G"],
    HToK: ["H", "I", "J", "K"],
    LToS: ["L", "M", "N", "O", "P", "Q", "R", "S"],
    TToZ: ["T", "U", "V", "W", "X", "Y", "Z"]
  };
  let resList = {
    "A-G": [],
    "H-K": [],
    "L-S": [],
    "T-Z": []
  };
  let cityArr = [];
  for (let i = 0; i < dataList.length; i++) {
    //遍历数组,拿到城市名称
    let cityName = dataList[i][name];
    //取全部城市的首字母
    let fristName = pinyin.getCamelChars(cityName).substring(0, 1); //这里截取首字母的第一位
    //给原json添加首字母键值对
    dataList[i].first = fristName;
    //放入新数组
    cityArr.push(dataList[i]);
  }
  // let cityJson = {};
  // // 根据首字母键值对给原数据按首字母分类;
  // for (let i = 0; i < FristPin.length; i++) {
  // 	//这里的FirstPin是一个写入了所有字母的数组,见data中
  // 	cityJson[FristPin[i]] = cityArr.filter(function (value) {
  // 		return value.first === FristPin[i];
  // 	});
  // }
  // let cityjson = cityJson;
  let cityjson = cityArr;
  for (let key in cityjson) {
    if (pinList.AToG.indexOf(cityjson[key].first) > -1) {
      if (Array.isArray(cityjson[key]) && cityjson[key].length > 0) {
        for (let i = 0; i < cityjson[key].length; i++) {
          resList["A-G"].push(cityjson[key][i]);
        }
      } else {
        resList["A-G"].push(cityjson[key]);
      }
    } else if (pinList.HToK.indexOf(cityjson[key].first) > -1) {
      if (Array.isArray(cityjson[key]) && cityjson[key].length > 0) {
        for (let i = 0; i < cityjson[key].length; i++) {
          resList["H-K"].push(cityjson[key][i]);
        }
      } else {
        resList["H-K"].push(cityjson[key]);
      }
    } else if (pinList.LToS.indexOf(cityjson[key].first) > -1) {
      if (Array.isArray(cityjson[key]) && cityjson[key].length > 0) {
        for (let i = 0; i < cityjson[key].length; i++) {
          resList["L-S"].push(cityjson[key][i]);
        }
      } else {
        resList["L-S"].push(cityjson[key]);
      }
    } else if (pinList.TToZ.indexOf(cityjson[key].first) > -1) {
      if (Array.isArray(cityjson[key]) && cityjson[key].length > 0) {
        for (let i = 0; i < cityjson[key].length; i++) {
          resList["T-Z"].push(cityjson[key][i]);
        }
      } else {
        resList["T-Z"].push(cityjson[key]);
      }
    }
  }
  return resList;
}
