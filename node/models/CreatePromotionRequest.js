import { d408 as c0 } from '../descriptors/data/23.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8673 as c1 } from '../descriptors/data/385.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c2 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11302 as c3, d11303 as c4, d11305 as c5, d11306 as c6, d11307 as c7, d11308 as c11, d11312 as c24, d11313 as c25, d11314 as c26 } from '../descriptors/data/538.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10230 as c8, d10231 as c9, d10232 as c10, d10234 as c12, d10235 as c13 } from '../descriptors/data/471.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10236 as c14, d10237 as c15, d10238 as c16, d10239 as c27, d10240 as c28, d10241 as c29, d10242 as c30 } from '../descriptors/data/472.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8906 as c17 } from '../descriptors/data/399.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11143 as c18 } from '../descriptors/data/528.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10542 as c19, d10543 as c20, d10544 as c21, d10545 as c22, d10546 as c23 } from '../descriptors/data/493.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d408 as d408 } from '../descriptors/data/23.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d408;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreatePromotionRequest"]:c0(),["MetadataRequest"]:c1(),["MoneyValue"]:c2(),["PromotionApplicationMethodRequest"]:c3(),["PromotionCodeRequest"]:c4(),["PromotionCombinesWithRequest"]:c5(),["PromotionExclusivityRequest"]:c6(),["PromotionRecurrenceRequest"]:c7(),["PromotionRuleGroupRequest"]:c8(),["PromotionRuleRequest"]:c9(),["PromotionRuleValueRequest"]:c10(),["PromotionScheduleRequest"]:c11(),["SharedCodec1957"]:c12(),["SharedCodec1958"]:c13(),["SharedCodec1959"]:c14(),["SharedCodec1960"]:c15(),["SharedCodec1961"]:c16(),["SharedCodec247"]:c17(),["SharedCodec2694"]:c18(),["SharedCodec2701"]:c19(),["SharedCodec2702"]:c20(),["SharedCodec2703"]:c21(),["SharedCodec2704"]:c22(),["SharedCodec2705"]:c23(),["SharedCodec2707"]:c24(),["SharedCodec2708"]:c25(),["SharedCodec2709"]:c26(),["SharedCodec2760"]:c27(),["SharedCodec2761"]:c28(),["SharedCodec2762"]:c29(),["SharedCodec2763"]:c30()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreatePromotionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
