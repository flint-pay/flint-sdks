import { d1327 as c0 } from '../descriptors/data/66.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c1 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10232 as c2, d10233 as c3, d10234 as c4, d10236 as c5, d10237 as c6 } from '../descriptors/data/472.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10238 as c7, d10239 as c8, d10240 as c9, d10258 as c10, d10259 as c11, d10241 as c12, d10242 as c13, d10243 as c14, d10244 as c15 } from '../descriptors/data/473.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d1327 as d1327 } from '../descriptors/data/66.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1327;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyRewardAmountOffMethodRequest"]:c0(),["MoneyValue"]:c1(),["PromotionRuleGroupRequest"]:c2(),["PromotionRuleRequest"]:c3(),["PromotionRuleValueRequest"]:c4(),["SharedCodec1955"]:c5(),["SharedCodec1956"]:c6(),["SharedCodec1957"]:c7(),["SharedCodec1958"]:c8(),["SharedCodec1959"]:c9(),["SharedCodec1994"]:c10(),["SharedCodec1995"]:c11(),["SharedCodec2761"]:c12(),["SharedCodec2762"]:c13(),["SharedCodec2763"]:c14(),["SharedCodec2764"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyRewardAmountOffMethodRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
