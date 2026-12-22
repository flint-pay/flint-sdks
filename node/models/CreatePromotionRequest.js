import { d408 as c0 } from '../descriptors/data/23.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8673 as c1 } from '../descriptors/data/385.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c2 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11303 as c3, d11304 as c4, d11306 as c5, d11307 as c6, d11308 as c7, d11309 as c11, d11313 as c24, d11314 as c25, d11315 as c26 } from '../descriptors/data/539.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10232 as c8, d10233 as c9, d10234 as c10, d10236 as c12, d10237 as c13 } from '../descriptors/data/472.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10238 as c14, d10239 as c15, d10240 as c16, d10241 as c27, d10242 as c28, d10243 as c29, d10244 as c30 } from '../descriptors/data/473.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8906 as c17 } from '../descriptors/data/399.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11144 as c18 } from '../descriptors/data/529.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10543 as c19, d10544 as c20, d10545 as c21, d10546 as c22, d10547 as c23 } from '../descriptors/data/494.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d408 as d408 } from '../descriptors/data/23.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d408;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreatePromotionRequest"]:c0(),["MetadataRequest"]:c1(),["MoneyValue"]:c2(),["PromotionApplicationMethodRequest"]:c3(),["PromotionCodeRequest"]:c4(),["PromotionCombinesWithRequest"]:c5(),["PromotionExclusivityRequest"]:c6(),["PromotionRecurrenceRequest"]:c7(),["PromotionRuleGroupRequest"]:c8(),["PromotionRuleRequest"]:c9(),["PromotionRuleValueRequest"]:c10(),["PromotionScheduleRequest"]:c11(),["SharedCodec1955"]:c12(),["SharedCodec1956"]:c13(),["SharedCodec1957"]:c14(),["SharedCodec1958"]:c15(),["SharedCodec1959"]:c16(),["SharedCodec246"]:c17(),["SharedCodec2695"]:c18(),["SharedCodec2702"]:c19(),["SharedCodec2703"]:c20(),["SharedCodec2704"]:c21(),["SharedCodec2705"]:c22(),["SharedCodec2706"]:c23(),["SharedCodec2708"]:c24(),["SharedCodec2709"]:c25(),["SharedCodec2710"]:c26(),["SharedCodec2761"]:c27(),["SharedCodec2762"]:c28(),["SharedCodec2763"]:c29(),["SharedCodec2764"]:c30()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreatePromotionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
