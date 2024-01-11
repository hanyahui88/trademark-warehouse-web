import BaseRequest from "@/utils/http/index";
let request = new BaseRequest("");

export function validateGeeTest4(params) {
  return request.post("/api/shield/validateGeeTest4", params);
}

export const captchaId = "87fd3dcfb727dec5d9714eea27f543a7";
export const captchaId_patent = "a060fcfff10421917e2d4ae8fc1b0106";
