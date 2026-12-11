import { d10153 as c0, d10160 as c6, d10161 as c13, d10162 as c14, d10163 as c15, d10164 as c16, d10165 as c17 } from '../descriptors/data/469.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8505 as c1 } from '../descriptors/data/374.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10188 as c2, d10189 as c3, d10190 as c4, d10191 as c7, d10192 as c8, d10193 as c9, d10194 as c10, d10195 as c11, d10196 as c12, d10197 as c18, d10198 as c19, d10199 as c20, d10200 as c21 } from '../descriptors/data/470.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10203 as c5 } from '../descriptors/data/471.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10153 as d10153 } from '../descriptors/data/469.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10153;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyEarningRuleCreateRequest"]:c0(),["MoneyValue"]:c1(),["PromotionRuleGroupRequest"]:c2(),["PromotionRuleRequest"]:c3(),["PromotionRuleValueRequest"]:c4(),["SharedCodec142"]:c5(),["SharedCodec1927"]:c6(),["SharedCodec1928"]:c7(),["SharedCodec1929"]:c8(),["SharedCodec1930"]:c9(),["SharedCodec1931"]:c10(),["SharedCodec1932"]:c11(),["SharedCodec1933"]:c12(),["SharedCodec1934"]:c13(),["SharedCodec1935"]:c14(),["SharedCodec1936"]:c15(),["SharedCodec1937"]:c16(),["SharedCodec1938"]:c17(),["SharedCodec2716"]:c18(),["SharedCodec2717"]:c19(),["SharedCodec2718"]:c20(),["SharedCodec2719"]:c21()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyEarningRuleCreateRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
