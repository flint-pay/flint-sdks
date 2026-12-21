import { d10219 as c0, d10226 as c12, d10227 as c13, d10231 as c14 } from '../descriptors/data/472.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8552 as c1 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10253 as c2, d10254 as c3, d10255 as c4, d10256 as c6, d10257 as c7, d10258 as c8, d10232 as c15, d10233 as c16, d10234 as c17 } from '../descriptors/data/473.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10268 as c5, d10259 as c9, d10260 as c10, d10261 as c11, d10262 as c18, d10263 as c19, d10264 as c20, d10265 as c21 } from '../descriptors/data/474.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10219 as d10219 } from '../descriptors/data/472.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10219;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyEarningRuleUpdateRequest"]:c0(),["MoneyValue"]:c1(),["PromotionRuleGroupRequest"]:c2(),["PromotionRuleRequest"]:c3(),["PromotionRuleValueRequest"]:c4(),["SharedCodec162"]:c5(),["SharedCodec1958"]:c6(),["SharedCodec1959"]:c7(),["SharedCodec1960"]:c8(),["SharedCodec1961"]:c9(),["SharedCodec1962"]:c10(),["SharedCodec1963"]:c11(),["SharedCodec1964"]:c12(),["SharedCodec1965"]:c13(),["SharedCodec1970"]:c14(),["SharedCodec1971"]:c15(),["SharedCodec1972"]:c16(),["SharedCodec1973"]:c17(),["SharedCodec2763"]:c18(),["SharedCodec2764"]:c19(),["SharedCodec2765"]:c20(),["SharedCodec2766"]:c21()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyEarningRuleUpdateRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
