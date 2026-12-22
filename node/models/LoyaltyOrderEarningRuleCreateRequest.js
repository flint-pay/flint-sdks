import { d1313 as c0 } from '../descriptors/data/65.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c1 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10232 as c2, d10233 as c3, d10234 as c4, d10235 as c5, d10236 as c6, d10237 as c7 } from '../descriptors/data/472.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10238 as c8, d10239 as c9, d10240 as c10, d10241 as c13, d10242 as c14, d10243 as c15, d10244 as c16 } from '../descriptors/data/473.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10205 as c11, d10206 as c12 } from '../descriptors/data/471.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d1313 as d1313 } from '../descriptors/data/65.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1313;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyOrderEarningRuleCreateRequest"]:c0(),["MoneyValue"]:c1(),["PromotionRuleGroupRequest"]:c2(),["PromotionRuleRequest"]:c3(),["PromotionRuleValueRequest"]:c4(),["SharedCodec1954"]:c5(),["SharedCodec1955"]:c6(),["SharedCodec1956"]:c7(),["SharedCodec1957"]:c8(),["SharedCodec1958"]:c9(),["SharedCodec1959"]:c10(),["SharedCodec1960"]:c11(),["SharedCodec1961"]:c12(),["SharedCodec2761"]:c13(),["SharedCodec2762"]:c14(),["SharedCodec2763"]:c15(),["SharedCodec2764"]:c16()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyOrderEarningRuleCreateRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
