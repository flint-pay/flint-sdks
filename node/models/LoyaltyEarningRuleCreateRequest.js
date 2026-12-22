import { d10197 as c0, d10204 as c6, d10205 as c13, d10206 as c14, d10207 as c15, d10208 as c16, d10209 as c17 } from '../descriptors/data/471.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c1 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10232 as c2, d10233 as c3, d10234 as c4, d10235 as c7, d10236 as c8, d10237 as c9 } from '../descriptors/data/472.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10247 as c5, d10238 as c10, d10239 as c11, d10240 as c12, d10241 as c18, d10242 as c19, d10243 as c20, d10244 as c21 } from '../descriptors/data/473.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10197 as d10197 } from '../descriptors/data/471.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10197;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyEarningRuleCreateRequest"]:c0(),["MoneyValue"]:c1(),["PromotionRuleGroupRequest"]:c2(),["PromotionRuleRequest"]:c3(),["PromotionRuleValueRequest"]:c4(),["SharedCodec159"]:c5(),["SharedCodec1953"]:c6(),["SharedCodec1954"]:c7(),["SharedCodec1955"]:c8(),["SharedCodec1956"]:c9(),["SharedCodec1957"]:c10(),["SharedCodec1958"]:c11(),["SharedCodec1959"]:c12(),["SharedCodec1960"]:c13(),["SharedCodec1961"]:c14(),["SharedCodec1962"]:c15(),["SharedCodec1963"]:c16(),["SharedCodec1964"]:c17(),["SharedCodec2761"]:c18(),["SharedCodec2762"]:c19(),["SharedCodec2763"]:c20(),["SharedCodec2764"]:c21()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyEarningRuleCreateRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
