import { d356 as c0 } from '../descriptors/data/19.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10197 as c1, d10199 as c2, d10204 as c9, d10205 as c16, d10206 as c17, d10207 as c18, d10208 as c19, d10209 as c20 } from '../descriptors/data/471.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8673 as c3 } from '../descriptors/data/385.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c4 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10232 as c5, d10233 as c6, d10234 as c7, d10235 as c10, d10236 as c11, d10237 as c12 } from '../descriptors/data/472.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10247 as c8, d10238 as c13, d10239 as c14, d10240 as c15, d10241 as c21, d10242 as c22, d10243 as c23, d10244 as c24 } from '../descriptors/data/473.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d356 as d356 } from '../descriptors/data/19.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d356;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateLoyaltyProgramRequest"]:c0(),["LoyaltyEarningRuleCreateRequest"]:c1(),["LoyaltyPointsNameRequest"]:c2(),["MetadataRequest"]:c3(),["MoneyValue"]:c4(),["PromotionRuleGroupRequest"]:c5(),["PromotionRuleRequest"]:c6(),["PromotionRuleValueRequest"]:c7(),["SharedCodec159"]:c8(),["SharedCodec1953"]:c9(),["SharedCodec1954"]:c10(),["SharedCodec1955"]:c11(),["SharedCodec1956"]:c12(),["SharedCodec1957"]:c13(),["SharedCodec1958"]:c14(),["SharedCodec1959"]:c15(),["SharedCodec1960"]:c16(),["SharedCodec1961"]:c17(),["SharedCodec1962"]:c18(),["SharedCodec1963"]:c19(),["SharedCodec1964"]:c20(),["SharedCodec2761"]:c21(),["SharedCodec2762"]:c22(),["SharedCodec2763"]:c23(),["SharedCodec2764"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateLoyaltyProgramRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
