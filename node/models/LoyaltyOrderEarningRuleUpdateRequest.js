import { d1309 as c0 } from '../descriptors/data/66.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8505 as c1 } from '../descriptors/data/374.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10188 as c2, d10189 as c3, d10190 as c4, d10191 as c5, d10192 as c6, d10193 as c7, d10194 as c8, d10195 as c9, d10196 as c10, d10197 as c13, d10198 as c14, d10199 as c15, d10200 as c16 } from '../descriptors/data/470.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10161 as c11, d10162 as c12 } from '../descriptors/data/469.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d1309 as d1309 } from '../descriptors/data/66.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1309;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyOrderEarningRuleUpdateRequest"]:c0(),["MoneyValue"]:c1(),["PromotionRuleGroupRequest"]:c2(),["PromotionRuleRequest"]:c3(),["PromotionRuleValueRequest"]:c4(),["SharedCodec1928"]:c5(),["SharedCodec1929"]:c6(),["SharedCodec1930"]:c7(),["SharedCodec1931"]:c8(),["SharedCodec1932"]:c9(),["SharedCodec1933"]:c10(),["SharedCodec1934"]:c11(),["SharedCodec1935"]:c12(),["SharedCodec2716"]:c13(),["SharedCodec2717"]:c14(),["SharedCodec2718"]:c15(),["SharedCodec2719"]:c16()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyOrderEarningRuleUpdateRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
