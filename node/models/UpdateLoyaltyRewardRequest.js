import { d10254 as c0, d10255 as c1, d10236 as c9, d10237 as c10, d10238 as c11, d10256 as c12, d10257 as c13, d10258 as c14, d10259 as c15, d10260 as c16, d10239 as c17, d10240 as c18, d10241 as c19, d10242 as c20, d10261 as c23 } from '../descriptors/data/472.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c2 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10230 as c3, d10231 as c4, d10232 as c5, d10233 as c6, d10234 as c7, d10235 as c8 } from '../descriptors/data/471.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8674 as c21 } from '../descriptors/data/385.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8793 as c22 } from '../descriptors/data/392.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8365 as c24 } from '../descriptors/data/355.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8365 as d8365 } from '../descriptors/data/355.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8365;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyRewardApplicationMethodRequest"]:c0(),["LoyaltyRewardDiscountRequest"]:c1(),["MoneyValue"]:c2(),["PromotionRuleGroupRequest"]:c3(),["PromotionRuleRequest"]:c4(),["PromotionRuleValueRequest"]:c5(),["SharedCodec1956"]:c6(),["SharedCodec1957"]:c7(),["SharedCodec1958"]:c8(),["SharedCodec1959"]:c9(),["SharedCodec1960"]:c10(),["SharedCodec1961"]:c11(),["SharedCodec1996"]:c12(),["SharedCodec1997"]:c13(),["SharedCodec2002"]:c14(),["SharedCodec2003"]:c15(),["SharedCodec2004"]:c16(),["SharedCodec2760"]:c17(),["SharedCodec2761"]:c18(),["SharedCodec2762"]:c19(),["SharedCodec2763"]:c20(),["SharedCodec3357"]:c21(),["SharedCodec3360"]:c22(),["SharedCodec3418"]:c23(),["UpdateLoyaltyRewardRequest"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateLoyaltyRewardRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
