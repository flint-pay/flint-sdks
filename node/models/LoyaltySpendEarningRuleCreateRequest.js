import { d1347 as c0 } from '../descriptors/data/67.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c1 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10230 as c2, d10231 as c3, d10232 as c4, d10233 as c6, d10234 as c7, d10235 as c8 } from '../descriptors/data/471.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10245 as c5, d10236 as c9, d10237 as c10, d10238 as c11, d10239 as c14, d10240 as c15, d10241 as c16, d10242 as c17 } from '../descriptors/data/472.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10203 as c12, d10204 as c13 } from '../descriptors/data/470.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d1347 as d1347 } from '../descriptors/data/67.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1347;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltySpendEarningRuleCreateRequest"]:c0(),["MoneyValue"]:c1(),["PromotionRuleGroupRequest"]:c2(),["PromotionRuleRequest"]:c3(),["PromotionRuleValueRequest"]:c4(),["SharedCodec160"]:c5(),["SharedCodec1956"]:c6(),["SharedCodec1957"]:c7(),["SharedCodec1958"]:c8(),["SharedCodec1959"]:c9(),["SharedCodec1960"]:c10(),["SharedCodec1961"]:c11(),["SharedCodec1962"]:c12(),["SharedCodec1963"]:c13(),["SharedCodec2760"]:c14(),["SharedCodec2761"]:c15(),["SharedCodec2762"]:c16(),["SharedCodec2763"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltySpendEarningRuleCreateRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
