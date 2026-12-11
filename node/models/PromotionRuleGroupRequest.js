import { d8505 as c0 } from '../descriptors/data/374.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d10188 as c1, d10189 as c2, d10190 as c3, d10192 as c4, d10193 as c5, d10194 as c6, d10195 as c7, d10196 as c8, d10197 as c9, d10198 as c10, d10199 as c11, d10200 as c12 } from '../descriptors/data/470.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d10188 as d10188 } from '../descriptors/data/470.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10188;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PromotionRuleGroupRequest"]:c1(),["PromotionRuleRequest"]:c2(),["PromotionRuleValueRequest"]:c3(),["SharedCodec1929"]:c4(),["SharedCodec1930"]:c5(),["SharedCodec1931"]:c6(),["SharedCodec1932"]:c7(),["SharedCodec1933"]:c8(),["SharedCodec2716"]:c9(),["SharedCodec2717"]:c10(),["SharedCodec2718"]:c11(),["SharedCodec2719"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePromotionRuleGroupRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
