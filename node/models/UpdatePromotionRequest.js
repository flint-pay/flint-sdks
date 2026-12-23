import { d8537 as c0 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11301 as c1, d11304 as c2, d11309 as c13, d11310 as c14, d11311 as c15 } from '../descriptors/data/538.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10230 as c3, d10231 as c4, d10232 as c5, d10233 as c6, d10234 as c7, d10235 as c8 } from '../descriptors/data/471.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10236 as c9, d10237 as c10, d10238 as c11, d10239 as c21, d10240 as c22, d10241 as c23, d10242 as c24 } from '../descriptors/data/472.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8906 as c12 } from '../descriptors/data/399.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10542 as c16, d10543 as c17, d10544 as c18, d10545 as c19, d10546 as c20 } from '../descriptors/data/493.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8674 as c25 } from '../descriptors/data/385.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8793 as c26 } from '../descriptors/data/392.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11317 as c27, d11318 as c28, d11319 as c29, d11320 as c30, d11321 as c31, d11322 as c32 } from '../descriptors/data/539.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8389 as c33 } from '../descriptors/data/357.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8389 as d8389 } from '../descriptors/data/357.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8389;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PromotionApplicationMethodPatch"]:c1(),["PromotionCombinesWithPatch"]:c2(),["PromotionRuleGroupRequest"]:c3(),["PromotionRuleRequest"]:c4(),["PromotionRuleValueRequest"]:c5(),["SharedCodec1956"]:c6(),["SharedCodec1957"]:c7(),["SharedCodec1958"]:c8(),["SharedCodec1959"]:c9(),["SharedCodec1960"]:c10(),["SharedCodec1961"]:c11(),["SharedCodec247"]:c12(),["SharedCodec2698"]:c13(),["SharedCodec2699"]:c14(),["SharedCodec2700"]:c15(),["SharedCodec2701"]:c16(),["SharedCodec2702"]:c17(),["SharedCodec2703"]:c18(),["SharedCodec2704"]:c19(),["SharedCodec2705"]:c20(),["SharedCodec2760"]:c21(),["SharedCodec2761"]:c22(),["SharedCodec2762"]:c23(),["SharedCodec2763"]:c24(),["SharedCodec3357"]:c25(),["SharedCodec3360"]:c26(),["SharedCodec3460"]:c27(),["SharedCodec3461"]:c28(),["SharedCodec3462"]:c29(),["SharedCodec3463"]:c30(),["SharedCodec3464"]:c31(),["SharedCodec3465"]:c32(),["UpdatePromotionRequest"]:c33()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdatePromotionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
