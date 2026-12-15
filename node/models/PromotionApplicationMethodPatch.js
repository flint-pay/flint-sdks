import { d8530 as c0 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8893 as c1 } from '../descriptors/data/399.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11287 as c2 } from '../descriptors/data/539.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10223 as c3, d10224 as c4, d10225 as c5, d10226 as c6, d10227 as c7, d10228 as c8 } from '../descriptors/data/472.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10229 as c9, d10230 as c10, d10231 as c11, d10232 as c20, d10233 as c21, d10234 as c22, d10235 as c23 } from '../descriptors/data/473.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11295 as c12, d11296 as c13, d11297 as c14 } from '../descriptors/data/540.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10525 as c15, d10526 as c16, d10527 as c17, d10528 as c18, d10529 as c19 } from '../descriptors/data/494.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11287 as d11287 } from '../descriptors/data/539.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11287;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PlatformFeeMoney"]:c1(),["PromotionApplicationMethodPatch"]:c2(),["PromotionRuleGroupRequest"]:c3(),["PromotionRuleRequest"]:c4(),["PromotionRuleValueRequest"]:c5(),["SharedCodec1940"]:c6(),["SharedCodec1941"]:c7(),["SharedCodec1942"]:c8(),["SharedCodec1943"]:c9(),["SharedCodec1944"]:c10(),["SharedCodec1945"]:c11(),["SharedCodec2668"]:c12(),["SharedCodec2669"]:c13(),["SharedCodec2670"]:c14(),["SharedCodec2671"]:c15(),["SharedCodec2672"]:c16(),["SharedCodec2673"]:c17(),["SharedCodec2674"]:c18(),["SharedCodec2675"]:c19(),["SharedCodec2731"]:c20(),["SharedCodec2732"]:c21(),["SharedCodec2733"]:c22(),["SharedCodec2734"]:c23()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePromotionApplicationMethodPatch(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
