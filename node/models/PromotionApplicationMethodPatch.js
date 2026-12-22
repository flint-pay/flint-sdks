import { d8537 as c0 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11302 as c1, d11310 as c12, d11311 as c13, d11312 as c14 } from '../descriptors/data/539.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10232 as c2, d10233 as c3, d10234 as c4, d10235 as c5, d10236 as c6, d10237 as c7 } from '../descriptors/data/472.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10238 as c8, d10239 as c9, d10240 as c10, d10241 as c20, d10242 as c21, d10243 as c22, d10244 as c23 } from '../descriptors/data/473.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8906 as c11 } from '../descriptors/data/399.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10543 as c15, d10544 as c16, d10545 as c17, d10546 as c18, d10547 as c19 } from '../descriptors/data/494.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11302 as d11302 } from '../descriptors/data/539.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11302;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PromotionApplicationMethodPatch"]:c1(),["PromotionRuleGroupRequest"]:c2(),["PromotionRuleRequest"]:c3(),["PromotionRuleValueRequest"]:c4(),["SharedCodec1954"]:c5(),["SharedCodec1955"]:c6(),["SharedCodec1956"]:c7(),["SharedCodec1957"]:c8(),["SharedCodec1958"]:c9(),["SharedCodec1959"]:c10(),["SharedCodec246"]:c11(),["SharedCodec2699"]:c12(),["SharedCodec2700"]:c13(),["SharedCodec2701"]:c14(),["SharedCodec2702"]:c15(),["SharedCodec2703"]:c16(),["SharedCodec2704"]:c17(),["SharedCodec2705"]:c18(),["SharedCodec2706"]:c19(),["SharedCodec2761"]:c20(),["SharedCodec2762"]:c21(),["SharedCodec2763"]:c22(),["SharedCodec2764"]:c23()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePromotionApplicationMethodPatch(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
