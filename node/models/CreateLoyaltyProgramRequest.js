import { d348 as c0 } from '../descriptors/data/19.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10153 as c1, d10155 as c2, d10160 as c9, d10161 as c16, d10162 as c17, d10163 as c18, d10164 as c19, d10165 as c20 } from '../descriptors/data/469.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8635 as c3 } from '../descriptors/data/383.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8505 as c4 } from '../descriptors/data/374.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10188 as c5, d10189 as c6, d10190 as c7, d10191 as c10, d10192 as c11, d10193 as c12, d10194 as c13, d10195 as c14, d10196 as c15, d10197 as c21, d10198 as c22, d10199 as c23, d10200 as c24 } from '../descriptors/data/470.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10203 as c8 } from '../descriptors/data/471.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d348 as d348 } from '../descriptors/data/19.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d348;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateLoyaltyProgramRequest"]:c0(),["LoyaltyEarningRuleCreateRequest"]:c1(),["LoyaltyPointsNameRequest"]:c2(),["MetadataRequest"]:c3(),["MoneyValue"]:c4(),["PromotionRuleGroupRequest"]:c5(),["PromotionRuleRequest"]:c6(),["PromotionRuleValueRequest"]:c7(),["SharedCodec142"]:c8(),["SharedCodec1927"]:c9(),["SharedCodec1928"]:c10(),["SharedCodec1929"]:c11(),["SharedCodec1930"]:c12(),["SharedCodec1931"]:c13(),["SharedCodec1932"]:c14(),["SharedCodec1933"]:c15(),["SharedCodec1934"]:c16(),["SharedCodec1935"]:c17(),["SharedCodec1936"]:c18(),["SharedCodec1937"]:c19(),["SharedCodec1938"]:c20(),["SharedCodec2716"]:c21(),["SharedCodec2717"]:c22(),["SharedCodec2718"]:c23(),["SharedCodec2719"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateLoyaltyProgramRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
