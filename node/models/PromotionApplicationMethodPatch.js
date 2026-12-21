import { d8552 as c0 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8922 as c1 } from '../descriptors/data/400.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11323 as c2 } from '../descriptors/data/541.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10254 as c3, d10255 as c4, d10256 as c5, d10257 as c6, d10258 as c7, d10259 as c8 } from '../descriptors/data/473.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10260 as c9, d10261 as c10, d10262 as c11, d10263 as c20, d10264 as c21, d10265 as c22, d10266 as c23 } from '../descriptors/data/474.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11331 as c12, d11332 as c13, d11333 as c14 } from '../descriptors/data/542.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10558 as c15, d10559 as c16, d10560 as c17, d10561 as c18, d10562 as c19 } from '../descriptors/data/495.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11323 as d11323 } from '../descriptors/data/541.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11323;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PlatformFeeMoney"]:c1(),["PromotionApplicationMethodPatch"]:c2(),["PromotionRuleGroupRequest"]:c3(),["PromotionRuleRequest"]:c4(),["PromotionRuleValueRequest"]:c5(),["SharedCodec1963"]:c6(),["SharedCodec1964"]:c7(),["SharedCodec1965"]:c8(),["SharedCodec1966"]:c9(),["SharedCodec1967"]:c10(),["SharedCodec1968"]:c11(),["SharedCodec2703"]:c12(),["SharedCodec2704"]:c13(),["SharedCodec2705"]:c14(),["SharedCodec2706"]:c15(),["SharedCodec2707"]:c16(),["SharedCodec2708"]:c17(),["SharedCodec2709"]:c18(),["SharedCodec2710"]:c19(),["SharedCodec2765"]:c20(),["SharedCodec2766"]:c21(),["SharedCodec2767"]:c22(),["SharedCodec2768"]:c23()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePromotionApplicationMethodPatch(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
