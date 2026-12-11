import { d349 as c0 } from '../descriptors/data/19.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d10212 as c1, d10213 as c2, d10214 as c14, d10215 as c15, d10216 as c16, d10217 as c17, d10218 as c18 } from '../descriptors/data/471.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8635 as c3 } from '../descriptors/data/383.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8505 as c4 } from '../descriptors/data/374.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d10188 as c5, d10189 as c6, d10190 as c7, d10191 as c8, d10192 as c9, d10193 as c10, d10194 as c11, d10195 as c12, d10196 as c13, d10197 as c19, d10198 as c20, d10199 as c21, d10200 as c22 } from '../descriptors/data/470.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d349 as d349 } from '../descriptors/data/19.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d349;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateLoyaltyRewardRequest"]:c0(),["LoyaltyRewardApplicationMethodRequest"]:c1(),["LoyaltyRewardDiscountRequest"]:c2(),["MetadataRequest"]:c3(),["MoneyValue"]:c4(),["PromotionRuleGroupRequest"]:c5(),["PromotionRuleRequest"]:c6(),["PromotionRuleValueRequest"]:c7(),["SharedCodec1928"]:c8(),["SharedCodec1929"]:c9(),["SharedCodec1930"]:c10(),["SharedCodec1931"]:c11(),["SharedCodec1932"]:c12(),["SharedCodec1933"]:c13(),["SharedCodec1968"]:c14(),["SharedCodec1969"]:c15(),["SharedCodec1974"]:c16(),["SharedCodec1975"]:c17(),["SharedCodec1976"]:c18(),["SharedCodec2716"]:c19(),["SharedCodec2717"]:c20(),["SharedCodec2718"]:c21(),["SharedCodec2719"]:c22()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateLoyaltyRewardRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
