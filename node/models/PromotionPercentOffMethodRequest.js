import { d8537 as c0 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d1820 as c1 } from '../descriptors/data/91.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11308 as c2 } from '../descriptors/data/539.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10232 as c3, d10233 as c4, d10234 as c5, d10236 as c6, d10237 as c7 } from '../descriptors/data/472.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10238 as c8, d10239 as c9, d10240 as c10, d10241 as c16, d10242 as c17, d10243 as c18, d10244 as c19 } from '../descriptors/data/473.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10543 as c11, d10544 as c12, d10545 as c13, d10546 as c14, d10547 as c15 } from '../descriptors/data/494.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d1820 as d1820 } from '../descriptors/data/91.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1820;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PromotionPercentOffMethodRequest"]:c1(),["PromotionRecurrenceRequest"]:c2(),["PromotionRuleGroupRequest"]:c3(),["PromotionRuleRequest"]:c4(),["PromotionRuleValueRequest"]:c5(),["SharedCodec1955"]:c6(),["SharedCodec1956"]:c7(),["SharedCodec1957"]:c8(),["SharedCodec1958"]:c9(),["SharedCodec1959"]:c10(),["SharedCodec2702"]:c11(),["SharedCodec2703"]:c12(),["SharedCodec2704"]:c13(),["SharedCodec2705"]:c14(),["SharedCodec2706"]:c15(),["SharedCodec2761"]:c16(),["SharedCodec2762"]:c17(),["SharedCodec2763"]:c18(),["SharedCodec2764"]:c19()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePromotionPercentOffMethodRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
