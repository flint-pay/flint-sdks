import { d10256 as c0, d10257 as c1, d10238 as c9, d10239 as c10, d10240 as c11, d10258 as c12, d10259 as c13, d10260 as c14, d10261 as c15, d10262 as c16, d10241 as c17, d10242 as c18, d10243 as c19, d10244 as c20, d10263 as c23 } from '../descriptors/data/473.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c2 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10232 as c3, d10233 as c4, d10234 as c5, d10235 as c6, d10236 as c7, d10237 as c8 } from '../descriptors/data/472.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8674 as c21 } from '../descriptors/data/385.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8793 as c22 } from '../descriptors/data/392.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8365 as c24 } from '../descriptors/data/355.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8365 as d8365 } from '../descriptors/data/355.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8365;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyRewardApplicationMethodRequest"]:c0(),["LoyaltyRewardDiscountRequest"]:c1(),["MoneyValue"]:c2(),["PromotionRuleGroupRequest"]:c3(),["PromotionRuleRequest"]:c4(),["PromotionRuleValueRequest"]:c5(),["SharedCodec1954"]:c6(),["SharedCodec1955"]:c7(),["SharedCodec1956"]:c8(),["SharedCodec1957"]:c9(),["SharedCodec1958"]:c10(),["SharedCodec1959"]:c11(),["SharedCodec1994"]:c12(),["SharedCodec1995"]:c13(),["SharedCodec2000"]:c14(),["SharedCodec2001"]:c15(),["SharedCodec2002"]:c16(),["SharedCodec2761"]:c17(),["SharedCodec2762"]:c18(),["SharedCodec2763"]:c19(),["SharedCodec2764"]:c20(),["SharedCodec3358"]:c21(),["SharedCodec3361"]:c22(),["SharedCodec3419"]:c23(),["UpdateLoyaltyRewardRequest"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateLoyaltyRewardRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
