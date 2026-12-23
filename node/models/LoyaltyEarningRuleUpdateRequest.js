import { d10196 as c0, d10203 as c12, d10204 as c13, d10208 as c14 } from '../descriptors/data/470.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c1 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10230 as c2, d10231 as c3, d10232 as c4, d10233 as c6, d10234 as c7, d10235 as c8, d10209 as c15, d10210 as c16, d10211 as c17 } from '../descriptors/data/471.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10245 as c5, d10236 as c9, d10237 as c10, d10238 as c11, d10239 as c18, d10240 as c19, d10241 as c20, d10242 as c21 } from '../descriptors/data/472.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10196 as d10196 } from '../descriptors/data/470.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10196;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyEarningRuleUpdateRequest"]:c0(),["MoneyValue"]:c1(),["PromotionRuleGroupRequest"]:c2(),["PromotionRuleRequest"]:c3(),["PromotionRuleValueRequest"]:c4(),["SharedCodec160"]:c5(),["SharedCodec1956"]:c6(),["SharedCodec1957"]:c7(),["SharedCodec1958"]:c8(),["SharedCodec1959"]:c9(),["SharedCodec1960"]:c10(),["SharedCodec1961"]:c11(),["SharedCodec1962"]:c12(),["SharedCodec1963"]:c13(),["SharedCodec1968"]:c14(),["SharedCodec1969"]:c15(),["SharedCodec1970"]:c16(),["SharedCodec1971"]:c17(),["SharedCodec2760"]:c18(),["SharedCodec2761"]:c19(),["SharedCodec2762"]:c20(),["SharedCodec2763"]:c21()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyEarningRuleUpdateRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
