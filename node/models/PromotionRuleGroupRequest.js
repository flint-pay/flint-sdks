import { d8537 as c0 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10232 as c1, d10233 as c2, d10234 as c3, d10236 as c4, d10237 as c5 } from '../descriptors/data/472.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10238 as c6, d10239 as c7, d10240 as c8, d10241 as c9, d10242 as c10, d10243 as c11, d10244 as c12 } from '../descriptors/data/473.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10232 as d10232 } from '../descriptors/data/472.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10232;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PromotionRuleGroupRequest"]:c1(),["PromotionRuleRequest"]:c2(),["PromotionRuleValueRequest"]:c3(),["SharedCodec1955"]:c4(),["SharedCodec1956"]:c5(),["SharedCodec1957"]:c6(),["SharedCodec1958"]:c7(),["SharedCodec1959"]:c8(),["SharedCodec2761"]:c9(),["SharedCodec2762"]:c10(),["SharedCodec2763"]:c11(),["SharedCodec2764"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePromotionRuleGroupRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
