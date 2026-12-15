import { d402 as c0 } from '../descriptors/data/23.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8660 as c1 } from '../descriptors/data/385.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c2 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8893 as c3 } from '../descriptors/data/399.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11288 as c4, d11289 as c5 } from '../descriptors/data/539.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11291 as c6, d11292 as c7, d11293 as c8, d11294 as c12, d11298 as c24, d11299 as c25, d11300 as c26 } from '../descriptors/data/540.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10223 as c9, d10224 as c10, d10225 as c11, d10227 as c13, d10228 as c14 } from '../descriptors/data/472.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10229 as c15, d10230 as c16, d10231 as c17, d10232 as c27, d10233 as c28, d10234 as c29, d10235 as c30 } from '../descriptors/data/473.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11129 as c18 } from '../descriptors/data/530.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10525 as c19, d10526 as c20, d10527 as c21, d10528 as c22, d10529 as c23 } from '../descriptors/data/494.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d402 as d402 } from '../descriptors/data/23.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d402;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreatePromotionRequest"]:c0(),["MetadataRequest"]:c1(),["MoneyValue"]:c2(),["PlatformFeeMoney"]:c3(),["PromotionApplicationMethodRequest"]:c4(),["PromotionCodeRequest"]:c5(),["PromotionCombinesWithRequest"]:c6(),["PromotionExclusivityRequest"]:c7(),["PromotionRecurrenceRequest"]:c8(),["PromotionRuleGroupRequest"]:c9(),["PromotionRuleRequest"]:c10(),["PromotionRuleValueRequest"]:c11(),["PromotionScheduleRequest"]:c12(),["SharedCodec1941"]:c13(),["SharedCodec1942"]:c14(),["SharedCodec1943"]:c15(),["SharedCodec1944"]:c16(),["SharedCodec1945"]:c17(),["SharedCodec2664"]:c18(),["SharedCodec2671"]:c19(),["SharedCodec2672"]:c20(),["SharedCodec2673"]:c21(),["SharedCodec2674"]:c22(),["SharedCodec2675"]:c23(),["SharedCodec2677"]:c24(),["SharedCodec2678"]:c25(),["SharedCodec2679"]:c26(),["SharedCodec2731"]:c27(),["SharedCodec2732"]:c28(),["SharedCodec2733"]:c29(),["SharedCodec2734"]:c30()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreatePromotionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
