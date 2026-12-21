import { d8552 as c0 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8922 as c1 } from '../descriptors/data/400.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11322 as c2 } from '../descriptors/data/541.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11327 as c3, d11332 as c18, d11333 as c19, d11334 as c20 } from '../descriptors/data/542.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10253 as c4, d10254 as c5, d10255 as c6, d10257 as c7, d10258 as c8 } from '../descriptors/data/473.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10259 as c9, d10260 as c10, d10261 as c11, d10262 as c21, d10263 as c22, d10264 as c23, d10265 as c24 } from '../descriptors/data/474.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11163 as c12 } from '../descriptors/data/532.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10557 as c13, d10558 as c14, d10559 as c15, d10560 as c16, d10561 as c17 } from '../descriptors/data/495.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11322 as d11322 } from '../descriptors/data/541.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11322;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PlatformFeeMoney"]:c1(),["PromotionApplicationMethodRequest"]:c2(),["PromotionRecurrenceRequest"]:c3(),["PromotionRuleGroupRequest"]:c4(),["PromotionRuleRequest"]:c5(),["PromotionRuleValueRequest"]:c6(),["SharedCodec1959"]:c7(),["SharedCodec1960"]:c8(),["SharedCodec1961"]:c9(),["SharedCodec1962"]:c10(),["SharedCodec1963"]:c11(),["SharedCodec2697"]:c12(),["SharedCodec2704"]:c13(),["SharedCodec2705"]:c14(),["SharedCodec2706"]:c15(),["SharedCodec2707"]:c16(),["SharedCodec2708"]:c17(),["SharedCodec2710"]:c18(),["SharedCodec2711"]:c19(),["SharedCodec2712"]:c20(),["SharedCodec2763"]:c21(),["SharedCodec2764"]:c22(),["SharedCodec2765"]:c23(),["SharedCodec2766"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePromotionApplicationMethodRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
