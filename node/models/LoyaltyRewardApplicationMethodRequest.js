import { d10212 as c0, d10214 as c10, d10215 as c11, d10216 as c12, d10217 as c13, d10218 as c14 } from '../descriptors/data/471.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8505 as c1 } from '../descriptors/data/374.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10188 as c2, d10189 as c3, d10190 as c4, d10192 as c5, d10193 as c6, d10194 as c7, d10195 as c8, d10196 as c9, d10197 as c15, d10198 as c16, d10199 as c17, d10200 as c18 } from '../descriptors/data/470.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10212 as d10212 } from '../descriptors/data/471.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10212;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyRewardApplicationMethodRequest"]:c0(),["MoneyValue"]:c1(),["PromotionRuleGroupRequest"]:c2(),["PromotionRuleRequest"]:c3(),["PromotionRuleValueRequest"]:c4(),["SharedCodec1929"]:c5(),["SharedCodec1930"]:c6(),["SharedCodec1931"]:c7(),["SharedCodec1932"]:c8(),["SharedCodec1933"]:c9(),["SharedCodec1968"]:c10(),["SharedCodec1969"]:c11(),["SharedCodec1974"]:c12(),["SharedCodec1975"]:c13(),["SharedCodec1976"]:c14(),["SharedCodec2716"]:c15(),["SharedCodec2717"]:c16(),["SharedCodec2718"]:c17(),["SharedCodec2719"]:c18()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyRewardApplicationMethodRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
