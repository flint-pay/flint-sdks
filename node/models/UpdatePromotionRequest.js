import { d8505 as c0 } from '../descriptors/data/374.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8857 as c1 } from '../descriptors/data/397.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d11243 as c2 } from '../descriptors/data/536.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d11246 as c3, d11251 as c13, d11252 as c14, d11253 as c15, d11259 as c27, d11260 as c28, d11261 as c29, d11262 as c30, d11263 as c31, d11264 as c32 } from '../descriptors/data/537.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10188 as c4, d10189 as c5, d10190 as c6, d10191 as c7, d10192 as c8, d10193 as c9, d10194 as c10, d10195 as c11, d10196 as c12, d10197 as c21, d10198 as c22, d10199 as c23, d10200 as c24 } from '../descriptors/data/470.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10487 as c16, d10488 as c17, d10489 as c18, d10490 as c19, d10491 as c20 } from '../descriptors/data/491.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8636 as c25 } from '../descriptors/data/383.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8744 as c26 } from '../descriptors/data/391.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8351 as c33 } from '../descriptors/data/354.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8351 as d8351 } from '../descriptors/data/354.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8351;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PlatformFeeMoney"]:c1(),["PromotionApplicationMethodPatch"]:c2(),["PromotionCombinesWithPatch"]:c3(),["PromotionRuleGroupRequest"]:c4(),["PromotionRuleRequest"]:c5(),["PromotionRuleValueRequest"]:c6(),["SharedCodec1928"]:c7(),["SharedCodec1929"]:c8(),["SharedCodec1930"]:c9(),["SharedCodec1931"]:c10(),["SharedCodec1932"]:c11(),["SharedCodec1933"]:c12(),["SharedCodec2653"]:c13(),["SharedCodec2654"]:c14(),["SharedCodec2655"]:c15(),["SharedCodec2656"]:c16(),["SharedCodec2657"]:c17(),["SharedCodec2658"]:c18(),["SharedCodec2659"]:c19(),["SharedCodec2660"]:c20(),["SharedCodec2716"]:c21(),["SharedCodec2717"]:c22(),["SharedCodec2718"]:c23(),["SharedCodec2719"]:c24(),["SharedCodec3308"]:c25(),["SharedCodec3311"]:c26(),["SharedCodec3411"]:c27(),["SharedCodec3412"]:c28(),["SharedCodec3413"]:c29(),["SharedCodec3414"]:c30(),["SharedCodec3415"]:c31(),["SharedCodec3416"]:c32(),["UpdatePromotionRequest"]:c33()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdatePromotionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
