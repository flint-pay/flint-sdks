import { d10198 as c0, d10205 as c12, d10206 as c13, d10210 as c14 } from '../descriptors/data/471.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c1 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10232 as c2, d10233 as c3, d10234 as c4, d10235 as c6, d10236 as c7, d10237 as c8, d10211 as c15, d10212 as c16, d10213 as c17 } from '../descriptors/data/472.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10247 as c5, d10238 as c9, d10239 as c10, d10240 as c11, d10241 as c18, d10242 as c19, d10243 as c20, d10244 as c21 } from '../descriptors/data/473.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10198 as d10198 } from '../descriptors/data/471.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10198;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyEarningRuleUpdateRequest"]:c0(),["MoneyValue"]:c1(),["PromotionRuleGroupRequest"]:c2(),["PromotionRuleRequest"]:c3(),["PromotionRuleValueRequest"]:c4(),["SharedCodec159"]:c5(),["SharedCodec1954"]:c6(),["SharedCodec1955"]:c7(),["SharedCodec1956"]:c8(),["SharedCodec1957"]:c9(),["SharedCodec1958"]:c10(),["SharedCodec1959"]:c11(),["SharedCodec1960"]:c12(),["SharedCodec1961"]:c13(),["SharedCodec1966"]:c14(),["SharedCodec1967"]:c15(),["SharedCodec1968"]:c16(),["SharedCodec1969"]:c17(),["SharedCodec2761"]:c18(),["SharedCodec2762"]:c19(),["SharedCodec2763"]:c20(),["SharedCodec2764"]:c21()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyEarningRuleUpdateRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
