import worker from "../src/worker.mjs";

export default worker.fetch;

export const config = {
  runtime: "edge",
  // 只保留 Google AI Studio 支持的亚洲区域
  // hkg1 (香港) 不在 Google 支持列表，已移除
  regions: [
    "sin1",  // 新加坡（亚洲最近可用节点）
    "hnd1",  // 东京
    "icn1",  // 首尔
    "kix1",  // 大阪
    "syd1",  // 悉尼
  ],
};
