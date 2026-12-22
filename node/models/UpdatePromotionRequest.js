import { d8537 as c0 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11302 as c1, d11305 as c2, d11310 as c13, d11311 as c14, d11312 as c15 } from '../descriptors/data/539.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10232 as c3, d10233 as c4, d10234 as c5, d10235 as c6, d10236 as c7, d10237 as c8 } from '../descriptors/data/472.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10238 as c9, d10239 as c10, d10240 as c11, d10241 as c21, d10242 as c22, d10243 as c23, d10244 as c24 } from '../descriptors/data/473.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8906 as c12 } from '../descriptors/data/399.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10543 as c16, d10544 as c17, d10545 as c18, d10546 as c19, d10547 as c20 } from '../descriptors/data/494.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8674 as c25 } from '../descriptors/data/385.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8793 as c26 } from '../descriptors/data/392.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11318 as c27, d11319 as c28, d11320 as c29, d11321 as c30, d11322 as c31, d11323 as c32 } from '../descriptors/data/540.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8389 as c33 } from '../descriptors/data/357.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8389 as d8389 } from '../descriptors/data/357.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8389;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PromotionApplicationMethodPatch"]:c1(),["PromotionCombinesWithPatch"]:c2(),["PromotionRuleGroupRequest"]:c3(),["PromotionRuleRequest"]:c4(),["PromotionRuleValueRequest"]:c5(),["SharedCodec1954"]:c6(),["SharedCodec1955"]:c7(),["SharedCodec1956"]:c8(),["SharedCodec1957"]:c9(),["SharedCodec1958"]:c10(),["SharedCodec1959"]:c11(),["SharedCodec246"]:c12(),["SharedCodec2699"]:c13(),["SharedCodec2700"]:c14(),["SharedCodec2701"]:c15(),["SharedCodec2702"]:c16(),["SharedCodec2703"]:c17(),["SharedCodec2704"]:c18(),["SharedCodec2705"]:c19(),["SharedCodec2706"]:c20(),["SharedCodec2761"]:c21(),["SharedCodec2762"]:c22(),["SharedCodec2763"]:c23(),["SharedCodec2764"]:c24(),["SharedCodec3358"]:c25(),["SharedCodec3361"]:c26(),["SharedCodec3461"]:c27(),["SharedCodec3462"]:c28(),["SharedCodec3463"]:c29(),["SharedCodec3464"]:c30(),["SharedCodec3465"]:c31(),["SharedCodec3466"]:c32(),["UpdatePromotionRequest"]:c33()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdatePromotionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
