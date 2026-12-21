import { d410 as c0 } from '../descriptors/data/23.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8688 as c1 } from '../descriptors/data/386.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8552 as c2 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8922 as c3 } from '../descriptors/data/400.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11322 as c4, d11323 as c5 } from '../descriptors/data/541.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11325 as c6, d11326 as c7, d11327 as c8, d11328 as c12, d11332 as c24, d11333 as c25, d11334 as c26 } from '../descriptors/data/542.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10253 as c9, d10254 as c10, d10255 as c11, d10257 as c13, d10258 as c14 } from '../descriptors/data/473.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10259 as c15, d10260 as c16, d10261 as c17, d10262 as c27, d10263 as c28, d10264 as c29, d10265 as c30 } from '../descriptors/data/474.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d11163 as c18 } from '../descriptors/data/532.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10557 as c19, d10558 as c20, d10559 as c21, d10560 as c22, d10561 as c23 } from '../descriptors/data/495.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d410 as d410 } from '../descriptors/data/23.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d410;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreatePromotionRequest"]:c0(),["MetadataRequest"]:c1(),["MoneyValue"]:c2(),["PlatformFeeMoney"]:c3(),["PromotionApplicationMethodRequest"]:c4(),["PromotionCodeRequest"]:c5(),["PromotionCombinesWithRequest"]:c6(),["PromotionExclusivityRequest"]:c7(),["PromotionRecurrenceRequest"]:c8(),["PromotionRuleGroupRequest"]:c9(),["PromotionRuleRequest"]:c10(),["PromotionRuleValueRequest"]:c11(),["PromotionScheduleRequest"]:c12(),["SharedCodec1959"]:c13(),["SharedCodec1960"]:c14(),["SharedCodec1961"]:c15(),["SharedCodec1962"]:c16(),["SharedCodec1963"]:c17(),["SharedCodec2697"]:c18(),["SharedCodec2704"]:c19(),["SharedCodec2705"]:c20(),["SharedCodec2706"]:c21(),["SharedCodec2707"]:c22(),["SharedCodec2708"]:c23(),["SharedCodec2710"]:c24(),["SharedCodec2711"]:c25(),["SharedCodec2712"]:c26(),["SharedCodec2763"]:c27(),["SharedCodec2764"]:c28(),["SharedCodec2765"]:c29(),["SharedCodec2766"]:c30()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreatePromotionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
