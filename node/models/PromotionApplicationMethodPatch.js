import { d8537 as c0 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11301 as c1, d11309 as c12, d11310 as c13, d11311 as c14 } from '../descriptors/data/538.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10230 as c2, d10231 as c3, d10232 as c4, d10233 as c5, d10234 as c6, d10235 as c7 } from '../descriptors/data/471.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10236 as c8, d10237 as c9, d10238 as c10, d10239 as c20, d10240 as c21, d10241 as c22, d10242 as c23 } from '../descriptors/data/472.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8906 as c11 } from '../descriptors/data/399.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10542 as c15, d10543 as c16, d10544 as c17, d10545 as c18, d10546 as c19 } from '../descriptors/data/493.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11301 as d11301 } from '../descriptors/data/538.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11301;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PromotionApplicationMethodPatch"]:c1(),["PromotionRuleGroupRequest"]:c2(),["PromotionRuleRequest"]:c3(),["PromotionRuleValueRequest"]:c4(),["SharedCodec1956"]:c5(),["SharedCodec1957"]:c6(),["SharedCodec1958"]:c7(),["SharedCodec1959"]:c8(),["SharedCodec1960"]:c9(),["SharedCodec1961"]:c10(),["SharedCodec247"]:c11(),["SharedCodec2698"]:c12(),["SharedCodec2699"]:c13(),["SharedCodec2700"]:c14(),["SharedCodec2701"]:c15(),["SharedCodec2702"]:c16(),["SharedCodec2703"]:c17(),["SharedCodec2704"]:c18(),["SharedCodec2705"]:c19(),["SharedCodec2760"]:c20(),["SharedCodec2761"]:c21(),["SharedCodec2762"]:c22(),["SharedCodec2763"]:c23()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePromotionApplicationMethodPatch(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
