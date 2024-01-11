import "@/assets/gt4/gt4.js";
import { validateGeeTest4, captchaId, captchaId_patent } from "@/apis/gt4";
const validateGee = async (data, fn, type, p) => {
  const params = {
    appKey: "quandashi4106565062",
    module: "source",
    methods: type,
    CheckGt4Type: "PCSource_4",
    captchaOutput: data.captcha_output,
    genTime: data.gen_time,
    lotNumber: data.lot_number,
    passToken: data.pass_token,
  };
  const res = await validateGeeTest4(params);
  if (res) {
    //再次请求的cb
    fn(p);
  }
};
const validateGee_patent = async (data, fn, type, p) => {
  const params = {
    appKey: "quandashi4106565062",
    module: "patent",
    methods: type,
    CheckGt4Type: "PCPatent_4",
    captchaOutput: data.captcha_output,
    genTime: data.gen_time,
    lotNumber: data.lot_number,
    passToken: data.pass_token,
  };
  const res = await validateGeeTest4(params);
  if (res) {
    //再次请求的cb
    fn(p);
  }
};
export const geetest4 = async (callback, type, p) => {
  initGeetest4(
    {
      captchaId,
      product: "bind",
      language: "zho",
      riskType: "word",
      hideClose: true,
      mask: { outside: false, bgColor: "#0000004d" },
    },
    (captchaObj) => {
      captchaObj
        .onReady(() => {
          captchaObj.showCaptcha();
        })
        .onSuccess(() => {
          var result = captchaObj.getValidate();
          validateGee(result, callback, type, p);
        })
        .onError(() => {
          captchaObj.reset();
        });
    }
  );
};

export const geetest4_patent = async (callback, type, p) => {
  initGeetest4(
    {
      captchaId: captchaId_patent,
      product: "bind",
      language: "zho",
      riskType: "word",
      hideClose: true,
      mask: { outside: false, bgColor: "#0000004d" },
    },
    (captchaObj) => {
      captchaObj
        .onReady(() => {
          captchaObj.showCaptcha();
        })
        .onSuccess(() => {
          var result = captchaObj.getValidate();
          validateGee_patent(result, callback, type, p);
        })
        .onError(() => {
          captchaObj.reset();
        });
    }
  );
};
