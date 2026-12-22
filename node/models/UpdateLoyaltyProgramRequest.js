import { d10198 as c0, d10199 as c1, d10205 as c13, d10206 as c14, d10210 as c15 } from '../descriptors/data/471.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c2 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10232 as c3, d10233 as c4, d10234 as c5, d10235 as c7, d10236 as c8, d10237 as c9, d10211 as c16, d10212 as c17, d10213 as c18, d10214 as c25 } from '../descriptors/data/472.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10247 as c6, d10238 as c10, d10239 as c11, d10240 as c12, d10241 as c19, d10242 as c20, d10243 as c21, d10244 as c22 } from '../descriptors/data/473.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8674 as c23 } from '../descriptors/data/385.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8793 as c24 } from '../descriptors/data/392.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8364 as c26 } from '../descriptors/data/355.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8364 as d8364 } from '../descriptors/data/355.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8364;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyEarningRuleUpdateRequest"]:c0(),["LoyaltyPointsNameRequest"]:c1(),["MoneyValue"]:c2(),["PromotionRuleGroupRequest"]:c3(),["PromotionRuleRequest"]:c4(),["PromotionRuleValueRequest"]:c5(),["SharedCodec159"]:c6(),["SharedCodec1954"]:c7(),["SharedCodec1955"]:c8(),["SharedCodec1956"]:c9(),["SharedCodec1957"]:c10(),["SharedCodec1958"]:c11(),["SharedCodec1959"]:c12(),["SharedCodec1960"]:c13(),["SharedCodec1961"]:c14(),["SharedCodec1966"]:c15(),["SharedCodec1967"]:c16(),["SharedCodec1968"]:c17(),["SharedCodec1969"]:c18(),["SharedCodec2761"]:c19(),["SharedCodec2762"]:c20(),["SharedCodec2763"]:c21(),["SharedCodec2764"]:c22(),["SharedCodec3358"]:c23(),["SharedCodec3361"]:c24(),["SharedCodec3418"]:c25(),["UpdateLoyaltyProgramRequest"]:c26()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateLoyaltyProgramRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
