import { d8505 as c0 } from '../descriptors/data/374.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8857 as c1 } from '../descriptors/data/397.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d1784 as c2 } from '../descriptors/data/89.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11249 as c3 } from '../descriptors/data/537.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d10188 as c4, d10189 as c5, d10190 as c6, d10192 as c7, d10193 as c8, d10194 as c9, d10195 as c10, d10196 as c11, d10197 as c18, d10198 as c19, d10199 as c20, d10200 as c21 } from '../descriptors/data/470.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11085 as c12 } from '../descriptors/data/527.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d10487 as c13, d10488 as c14, d10489 as c15, d10490 as c16, d10491 as c17 } from '../descriptors/data/491.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d1784 as d1784 } from '../descriptors/data/89.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1784;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PlatformFeeMoney"]:c1(),["PromotionAmountOffMethodRequest"]:c2(),["PromotionRecurrenceRequest"]:c3(),["PromotionRuleGroupRequest"]:c4(),["PromotionRuleRequest"]:c5(),["PromotionRuleValueRequest"]:c6(),["SharedCodec1929"]:c7(),["SharedCodec1930"]:c8(),["SharedCodec1931"]:c9(),["SharedCodec1932"]:c10(),["SharedCodec1933"]:c11(),["SharedCodec2649"]:c12(),["SharedCodec2656"]:c13(),["SharedCodec2657"]:c14(),["SharedCodec2658"]:c15(),["SharedCodec2659"]:c16(),["SharedCodec2660"]:c17(),["SharedCodec2716"]:c18(),["SharedCodec2717"]:c19(),["SharedCodec2718"]:c20(),["SharedCodec2719"]:c21()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePromotionAmountOffMethodRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
