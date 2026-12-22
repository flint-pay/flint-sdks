import { d357 as c0 } from '../descriptors/data/19.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10256 as c1, d10257 as c2, d10238 as c11, d10239 as c12, d10240 as c13, d10258 as c14, d10259 as c15, d10260 as c16, d10261 as c17, d10262 as c18, d10241 as c19, d10242 as c20, d10243 as c21, d10244 as c22 } from '../descriptors/data/473.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8673 as c3 } from '../descriptors/data/385.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c4 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10232 as c5, d10233 as c6, d10234 as c7, d10235 as c8, d10236 as c9, d10237 as c10 } from '../descriptors/data/472.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d357 as d357 } from '../descriptors/data/19.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d357;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateLoyaltyRewardRequest"]:c0(),["LoyaltyRewardApplicationMethodRequest"]:c1(),["LoyaltyRewardDiscountRequest"]:c2(),["MetadataRequest"]:c3(),["MoneyValue"]:c4(),["PromotionRuleGroupRequest"]:c5(),["PromotionRuleRequest"]:c6(),["PromotionRuleValueRequest"]:c7(),["SharedCodec1954"]:c8(),["SharedCodec1955"]:c9(),["SharedCodec1956"]:c10(),["SharedCodec1957"]:c11(),["SharedCodec1958"]:c12(),["SharedCodec1959"]:c13(),["SharedCodec1994"]:c14(),["SharedCodec1995"]:c15(),["SharedCodec2000"]:c16(),["SharedCodec2001"]:c17(),["SharedCodec2002"]:c18(),["SharedCodec2761"]:c19(),["SharedCodec2762"]:c20(),["SharedCodec2763"]:c21(),["SharedCodec2764"]:c22()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateLoyaltyRewardRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
