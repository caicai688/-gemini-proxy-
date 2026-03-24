import worker from "../src/worker.mjs";

export default worker.fetch;

export const config = {
  runtime: "edge",
  regions: ["sin1", "hnd1", "icn1", "kix1", "syd1"],
};