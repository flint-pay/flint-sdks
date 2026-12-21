import { d10218 as c0, d10225 as c6, d10226 as c13, d10227 as c14, d10228 as c15, d10229 as c16, d10230 as c17 } from '../descriptors/data/472.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8552 as c1 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10253 as c2, d10254 as c3, d10255 as c4, d10256 as c7, d10257 as c8, d10258 as c9 } from '../descriptors/data/473.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10268 as c5, d10259 as c10, d10260 as c11, d10261 as c12, d10262 as c18, d10263 as c19, d10264 as c20, d10265 as c21 } from '../descriptors/data/474.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10218 as d10218 } from '../descriptors/data/472.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10218;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyEarningRuleCreateRequest"]:c0(),["MoneyValue"]:c1(),["PromotionRuleGroupRequest"]:c2(),["PromotionRuleRequest"]:c3(),["PromotionRuleValueRequest"]:c4(),["SharedCodec162"]:c5(),["SharedCodec1957"]:c6(),["SharedCodec1958"]:c7(),["SharedCodec1959"]:c8(),["SharedCodec1960"]:c9(),["SharedCodec1961"]:c10(),["SharedCodec1962"]:c11(),["SharedCodec1963"]:c12(),["SharedCodec1964"]:c13(),["SharedCodec1965"]:c14(),["SharedCodec1966"]:c15(),["SharedCodec1967"]:c16(),["SharedCodec1968"]:c17(),["SharedCodec2763"]:c18(),["SharedCodec2764"]:c19(),["SharedCodec2765"]:c20(),["SharedCodec2766"]:c21()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyEarningRuleCreateRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
