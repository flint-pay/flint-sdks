import { d8530 as c0 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8893 as c1 } from '../descriptors/data/399.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11288 as c2 } from '../descriptors/data/539.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11293 as c3, d11298 as c18, d11299 as c19, d11300 as c20 } from '../descriptors/data/540.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10223 as c4, d10224 as c5, d10225 as c6, d10227 as c7, d10228 as c8 } from '../descriptors/data/472.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10229 as c9, d10230 as c10, d10231 as c11, d10232 as c21, d10233 as c22, d10234 as c23, d10235 as c24 } from '../descriptors/data/473.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11129 as c12 } from '../descriptors/data/530.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10525 as c13, d10526 as c14, d10527 as c15, d10528 as c16, d10529 as c17 } from '../descriptors/data/494.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11288 as d11288 } from '../descriptors/data/539.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11288;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PlatformFeeMoney"]:c1(),["PromotionApplicationMethodRequest"]:c2(),["PromotionRecurrenceRequest"]:c3(),["PromotionRuleGroupRequest"]:c4(),["PromotionRuleRequest"]:c5(),["PromotionRuleValueRequest"]:c6(),["SharedCodec1941"]:c7(),["SharedCodec1942"]:c8(),["SharedCodec1943"]:c9(),["SharedCodec1944"]:c10(),["SharedCodec1945"]:c11(),["SharedCodec2664"]:c12(),["SharedCodec2671"]:c13(),["SharedCodec2672"]:c14(),["SharedCodec2673"]:c15(),["SharedCodec2674"]:c16(),["SharedCodec2675"]:c17(),["SharedCodec2677"]:c18(),["SharedCodec2678"]:c19(),["SharedCodec2679"]:c20(),["SharedCodec2731"]:c21(),["SharedCodec2732"]:c22(),["SharedCodec2733"]:c23(),["SharedCodec2734"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePromotionApplicationMethodRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
