import { d8552 as c0 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d1824 as c1 } from '../descriptors/data/91.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11329 as c2 } from '../descriptors/data/542.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10254 as c3, d10255 as c4, d10256 as c5, d10258 as c6, d10259 as c7 } from '../descriptors/data/473.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10260 as c8, d10261 as c9, d10262 as c10, d10263 as c16, d10264 as c17, d10265 as c18, d10266 as c19 } from '../descriptors/data/474.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10558 as c11, d10559 as c12, d10560 as c13, d10561 as c14, d10562 as c15 } from '../descriptors/data/495.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d1824 as d1824 } from '../descriptors/data/91.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1824;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PromotionPercentOffMethodRequest"]:c1(),["PromotionRecurrenceRequest"]:c2(),["PromotionRuleGroupRequest"]:c3(),["PromotionRuleRequest"]:c4(),["PromotionRuleValueRequest"]:c5(),["SharedCodec1964"]:c6(),["SharedCodec1965"]:c7(),["SharedCodec1966"]:c8(),["SharedCodec1967"]:c9(),["SharedCodec1968"]:c10(),["SharedCodec2706"]:c11(),["SharedCodec2707"]:c12(),["SharedCodec2708"]:c13(),["SharedCodec2709"]:c14(),["SharedCodec2710"]:c15(),["SharedCodec2765"]:c16(),["SharedCodec2766"]:c17(),["SharedCodec2767"]:c18(),["SharedCodec2768"]:c19()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePromotionPercentOffMethodRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
