import { d410 as c0 } from '../descriptors/data/23.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8688 as c1 } from '../descriptors/data/386.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c2 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8922 as c3 } from '../descriptors/data/400.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11324 as c4, d11325 as c5 } from '../descriptors/data/541.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11327 as c6, d11328 as c7, d11329 as c8, d11330 as c12, d11334 as c24, d11335 as c25, d11336 as c26 } from '../descriptors/data/542.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10254 as c9, d10255 as c10, d10256 as c11, d10258 as c13, d10259 as c14 } from '../descriptors/data/473.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10260 as c15, d10261 as c16, d10262 as c17, d10263 as c27, d10264 as c28, d10265 as c29, d10266 as c30 } from '../descriptors/data/474.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11165 as c18 } from '../descriptors/data/532.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10558 as c19, d10559 as c20, d10560 as c21, d10561 as c22, d10562 as c23 } from '../descriptors/data/495.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d410 as d410 } from '../descriptors/data/23.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d410;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreatePromotionRequest"]:c0(),["MetadataRequest"]:c1(),["MoneyValue"]:c2(),["PlatformFeeMoney"]:c3(),["PromotionApplicationMethodRequest"]:c4(),["PromotionCodeRequest"]:c5(),["PromotionCombinesWithRequest"]:c6(),["PromotionExclusivityRequest"]:c7(),["PromotionRecurrenceRequest"]:c8(),["PromotionRuleGroupRequest"]:c9(),["PromotionRuleRequest"]:c10(),["PromotionRuleValueRequest"]:c11(),["PromotionScheduleRequest"]:c12(),["SharedCodec1964"]:c13(),["SharedCodec1965"]:c14(),["SharedCodec1966"]:c15(),["SharedCodec1967"]:c16(),["SharedCodec1968"]:c17(),["SharedCodec2699"]:c18(),["SharedCodec2706"]:c19(),["SharedCodec2707"]:c20(),["SharedCodec2708"]:c21(),["SharedCodec2709"]:c22(),["SharedCodec2710"]:c23(),["SharedCodec2712"]:c24(),["SharedCodec2713"]:c25(),["SharedCodec2714"]:c26(),["SharedCodec2765"]:c27(),["SharedCodec2766"]:c28(),["SharedCodec2767"]:c29(),["SharedCodec2768"]:c30()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreatePromotionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
