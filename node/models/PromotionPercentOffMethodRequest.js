import { d8530 as c0 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d1812 as c1 } from '../descriptors/data/90.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11293 as c2 } from '../descriptors/data/540.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10223 as c3, d10224 as c4, d10225 as c5, d10227 as c6, d10228 as c7 } from '../descriptors/data/472.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10229 as c8, d10230 as c9, d10231 as c10, d10232 as c16, d10233 as c17, d10234 as c18, d10235 as c19 } from '../descriptors/data/473.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10525 as c11, d10526 as c12, d10527 as c13, d10528 as c14, d10529 as c15 } from '../descriptors/data/494.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d1812 as d1812 } from '../descriptors/data/90.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1812;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PromotionPercentOffMethodRequest"]:c1(),["PromotionRecurrenceRequest"]:c2(),["PromotionRuleGroupRequest"]:c3(),["PromotionRuleRequest"]:c4(),["PromotionRuleValueRequest"]:c5(),["SharedCodec1941"]:c6(),["SharedCodec1942"]:c7(),["SharedCodec1943"]:c8(),["SharedCodec1944"]:c9(),["SharedCodec1945"]:c10(),["SharedCodec2671"]:c11(),["SharedCodec2672"]:c12(),["SharedCodec2673"]:c13(),["SharedCodec2674"]:c14(),["SharedCodec2675"]:c15(),["SharedCodec2731"]:c16(),["SharedCodec2732"]:c17(),["SharedCodec2733"]:c18(),["SharedCodec2734"]:c19()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePromotionPercentOffMethodRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
