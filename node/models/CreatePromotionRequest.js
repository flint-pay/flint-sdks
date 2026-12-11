import { d400 as c0 } from '../descriptors/data/23.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8635 as c1 } from '../descriptors/data/383.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8505 as c2 } from '../descriptors/data/374.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8857 as c3 } from '../descriptors/data/397.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11244 as c4, d11245 as c5 } from '../descriptors/data/536.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11247 as c6, d11248 as c7, d11249 as c8, d11250 as c12, d11254 as c24, d11255 as c25, d11256 as c26 } from '../descriptors/data/537.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d10188 as c9, d10189 as c10, d10190 as c11, d10192 as c13, d10193 as c14, d10194 as c15, d10195 as c16, d10196 as c17, d10197 as c27, d10198 as c28, d10199 as c29, d10200 as c30 } from '../descriptors/data/470.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11085 as c18 } from '../descriptors/data/527.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d10487 as c19, d10488 as c20, d10489 as c21, d10490 as c22, d10491 as c23 } from '../descriptors/data/491.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d400 as d400 } from '../descriptors/data/23.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d400;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreatePromotionRequest"]:c0(),["MetadataRequest"]:c1(),["MoneyValue"]:c2(),["PlatformFeeMoney"]:c3(),["PromotionApplicationMethodRequest"]:c4(),["PromotionCodeRequest"]:c5(),["PromotionCombinesWithRequest"]:c6(),["PromotionExclusivityRequest"]:c7(),["PromotionRecurrenceRequest"]:c8(),["PromotionRuleGroupRequest"]:c9(),["PromotionRuleRequest"]:c10(),["PromotionRuleValueRequest"]:c11(),["PromotionScheduleRequest"]:c12(),["SharedCodec1929"]:c13(),["SharedCodec1930"]:c14(),["SharedCodec1931"]:c15(),["SharedCodec1932"]:c16(),["SharedCodec1933"]:c17(),["SharedCodec2649"]:c18(),["SharedCodec2656"]:c19(),["SharedCodec2657"]:c20(),["SharedCodec2658"]:c21(),["SharedCodec2659"]:c22(),["SharedCodec2660"]:c23(),["SharedCodec2662"]:c24(),["SharedCodec2663"]:c25(),["SharedCodec2664"]:c26(),["SharedCodec2716"]:c27(),["SharedCodec2717"]:c28(),["SharedCodec2718"]:c29(),["SharedCodec2719"]:c30()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreatePromotionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
