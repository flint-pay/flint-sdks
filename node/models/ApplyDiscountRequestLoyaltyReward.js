import { d10718 as c0, d10726 as c1 } from '../descriptors/data/504.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d10055 as c2 } from '../descriptors/data/463.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8505 as c3 } from '../descriptors/data/374.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8854 as c4, d8855 as c5, d8856 as c6 } from '../descriptors/data/397.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d10801 as c7 } from '../descriptors/data/507.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d10718 as d10718 } from '../descriptors/data/504.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10718;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ApplyDiscountRequestLoyaltyReward"]:c0(),["LoyaltyRewardRefRequest"]:c1(),["ManualDiscountRequest"]:c2(),["MoneyValue"]:c3(),["PromotionRefInputPromotionCode"]:c4(),["PromotionRefInputPromotionID"]:c5(),["PromotionRefRequest"]:c6(),["SharedCodec34"]:c7()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeApplyDiscountRequestLoyaltyReward(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
