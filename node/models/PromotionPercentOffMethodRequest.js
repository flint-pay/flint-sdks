import { d8552 as c0 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d1824 as c1 } from '../descriptors/data/91.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11327 as c2 } from '../descriptors/data/542.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10253 as c3, d10254 as c4, d10255 as c5, d10257 as c6, d10258 as c7 } from '../descriptors/data/473.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10259 as c8, d10260 as c9, d10261 as c10, d10262 as c16, d10263 as c17, d10264 as c18, d10265 as c19 } from '../descriptors/data/474.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10557 as c11, d10558 as c12, d10559 as c13, d10560 as c14, d10561 as c15 } from '../descriptors/data/495.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d1824 as d1824 } from '../descriptors/data/91.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1824;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PromotionPercentOffMethodRequest"]:c1(),["PromotionRecurrenceRequest"]:c2(),["PromotionRuleGroupRequest"]:c3(),["PromotionRuleRequest"]:c4(),["PromotionRuleValueRequest"]:c5(),["SharedCodec1959"]:c6(),["SharedCodec1960"]:c7(),["SharedCodec1961"]:c8(),["SharedCodec1962"]:c9(),["SharedCodec1963"]:c10(),["SharedCodec2704"]:c11(),["SharedCodec2705"]:c12(),["SharedCodec2706"]:c13(),["SharedCodec2707"]:c14(),["SharedCodec2708"]:c15(),["SharedCodec2763"]:c16(),["SharedCodec2764"]:c17(),["SharedCodec2765"]:c18(),["SharedCodec2766"]:c19()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePromotionPercentOffMethodRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
