import { d1331 as c0 } from '../descriptors/data/66.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8552 as c1 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10253 as c2, d10254 as c3, d10255 as c4, d10257 as c5, d10258 as c6 } from '../descriptors/data/473.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10259 as c7, d10260 as c8, d10261 as c9, d10279 as c10, d10280 as c11, d10262 as c12, d10263 as c13, d10264 as c14, d10265 as c15 } from '../descriptors/data/474.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d1331 as d1331 } from '../descriptors/data/66.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1331;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyRewardAmountOffMethodRequest"]:c0(),["MoneyValue"]:c1(),["PromotionRuleGroupRequest"]:c2(),["PromotionRuleRequest"]:c3(),["PromotionRuleValueRequest"]:c4(),["SharedCodec1959"]:c5(),["SharedCodec1960"]:c6(),["SharedCodec1961"]:c7(),["SharedCodec1962"]:c8(),["SharedCodec1963"]:c9(),["SharedCodec1998"]:c10(),["SharedCodec1999"]:c11(),["SharedCodec2763"]:c12(),["SharedCodec2764"]:c13(),["SharedCodec2765"]:c14(),["SharedCodec2766"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyRewardAmountOffMethodRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
