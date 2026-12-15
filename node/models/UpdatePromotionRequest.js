import { d8530 as c0 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8893 as c1 } from '../descriptors/data/399.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11287 as c2 } from '../descriptors/data/539.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11290 as c3, d11295 as c13, d11296 as c14, d11297 as c15, d11303 as c27, d11304 as c28, d11305 as c29, d11306 as c30, d11307 as c31, d11308 as c32 } from '../descriptors/data/540.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10223 as c4, d10224 as c5, d10225 as c6, d10226 as c7, d10227 as c8, d10228 as c9 } from '../descriptors/data/472.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10229 as c10, d10230 as c11, d10231 as c12, d10232 as c21, d10233 as c22, d10234 as c23, d10235 as c24 } from '../descriptors/data/473.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10525 as c16, d10526 as c17, d10527 as c18, d10528 as c19, d10529 as c20 } from '../descriptors/data/494.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8661 as c25 } from '../descriptors/data/385.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8780 as c26 } from '../descriptors/data/392.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8376 as c33 } from '../descriptors/data/356.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8376 as d8376 } from '../descriptors/data/356.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8376;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PlatformFeeMoney"]:c1(),["PromotionApplicationMethodPatch"]:c2(),["PromotionCombinesWithPatch"]:c3(),["PromotionRuleGroupRequest"]:c4(),["PromotionRuleRequest"]:c5(),["PromotionRuleValueRequest"]:c6(),["SharedCodec1940"]:c7(),["SharedCodec1941"]:c8(),["SharedCodec1942"]:c9(),["SharedCodec1943"]:c10(),["SharedCodec1944"]:c11(),["SharedCodec1945"]:c12(),["SharedCodec2668"]:c13(),["SharedCodec2669"]:c14(),["SharedCodec2670"]:c15(),["SharedCodec2671"]:c16(),["SharedCodec2672"]:c17(),["SharedCodec2673"]:c18(),["SharedCodec2674"]:c19(),["SharedCodec2675"]:c20(),["SharedCodec2731"]:c21(),["SharedCodec2732"]:c22(),["SharedCodec2733"]:c23(),["SharedCodec2734"]:c24(),["SharedCodec3326"]:c25(),["SharedCodec3329"]:c26(),["SharedCodec3429"]:c27(),["SharedCodec3430"]:c28(),["SharedCodec3431"]:c29(),["SharedCodec3432"]:c30(),["SharedCodec3433"]:c31(),["SharedCodec3434"]:c32(),["UpdatePromotionRequest"]:c33()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdatePromotionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
