import { d10254 as c0, d10236 as c7, d10237 as c8, d10238 as c9, d10256 as c10, d10257 as c11, d10258 as c12, d10259 as c13, d10260 as c14, d10239 as c15, d10240 as c16, d10241 as c17, d10242 as c18 } from '../descriptors/data/472.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c1 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10230 as c2, d10231 as c3, d10232 as c4, d10234 as c5, d10235 as c6 } from '../descriptors/data/471.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10254 as d10254 } from '../descriptors/data/472.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10254;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyRewardApplicationMethodRequest"]:c0(),["MoneyValue"]:c1(),["PromotionRuleGroupRequest"]:c2(),["PromotionRuleRequest"]:c3(),["PromotionRuleValueRequest"]:c4(),["SharedCodec1957"]:c5(),["SharedCodec1958"]:c6(),["SharedCodec1959"]:c7(),["SharedCodec1960"]:c8(),["SharedCodec1961"]:c9(),["SharedCodec1996"]:c10(),["SharedCodec1997"]:c11(),["SharedCodec2002"]:c12(),["SharedCodec2003"]:c13(),["SharedCodec2004"]:c14(),["SharedCodec2760"]:c15(),["SharedCodec2761"]:c16(),["SharedCodec2762"]:c17(),["SharedCodec2763"]:c18()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyRewardApplicationMethodRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
