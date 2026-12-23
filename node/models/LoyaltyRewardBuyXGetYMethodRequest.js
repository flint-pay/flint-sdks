import { d1333 as c0 } from '../descriptors/data/66.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c1 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10230 as c2, d10231 as c3, d10232 as c4, d10234 as c5, d10235 as c6 } from '../descriptors/data/471.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10236 as c7, d10237 as c8, d10238 as c9, d10239 as c10, d10240 as c11, d10241 as c12, d10242 as c13 } from '../descriptors/data/472.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d1333 as d1333 } from '../descriptors/data/66.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1333;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyRewardBuyXGetYMethodRequest"]:c0(),["MoneyValue"]:c1(),["PromotionRuleGroupRequest"]:c2(),["PromotionRuleRequest"]:c3(),["PromotionRuleValueRequest"]:c4(),["SharedCodec1957"]:c5(),["SharedCodec1958"]:c6(),["SharedCodec1959"]:c7(),["SharedCodec1960"]:c8(),["SharedCodec1961"]:c9(),["SharedCodec2760"]:c10(),["SharedCodec2761"]:c11(),["SharedCodec2762"]:c12(),["SharedCodec2763"]:c13()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyRewardBuyXGetYMethodRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
