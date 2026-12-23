import { d1315 as c0 } from '../descriptors/data/66.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c1 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10230 as c2, d10231 as c3, d10232 as c4, d10233 as c5, d10234 as c6, d10235 as c7 } from '../descriptors/data/471.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10236 as c8, d10237 as c9, d10238 as c10, d10239 as c13, d10240 as c14, d10241 as c15, d10242 as c16 } from '../descriptors/data/472.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10203 as c11, d10204 as c12 } from '../descriptors/data/470.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d1315 as d1315 } from '../descriptors/data/66.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1315;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyOrderEarningRuleUpdateRequest"]:c0(),["MoneyValue"]:c1(),["PromotionRuleGroupRequest"]:c2(),["PromotionRuleRequest"]:c3(),["PromotionRuleValueRequest"]:c4(),["SharedCodec1956"]:c5(),["SharedCodec1957"]:c6(),["SharedCodec1958"]:c7(),["SharedCodec1959"]:c8(),["SharedCodec1960"]:c9(),["SharedCodec1961"]:c10(),["SharedCodec1962"]:c11(),["SharedCodec1963"]:c12(),["SharedCodec2760"]:c13(),["SharedCodec2761"]:c14(),["SharedCodec2762"]:c15(),["SharedCodec2763"]:c16()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyOrderEarningRuleUpdateRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
