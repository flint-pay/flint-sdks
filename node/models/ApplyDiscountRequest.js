import { d22 as c0 } from '../descriptors/data/0.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10718 as c1, d10719 as c2, d10720 as c3, d10726 as c4 } from '../descriptors/data/504.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10055 as c5 } from '../descriptors/data/463.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8505 as c6 } from '../descriptors/data/374.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8854 as c7, d8855 as c8, d8856 as c9 } from '../descriptors/data/397.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10084 as c10, d10085 as c11 } from '../descriptors/data/465.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10801 as c12 } from '../descriptors/data/507.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d22 as d22 } from '../descriptors/data/0.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d22;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ApplyDiscountRequest"]:c0(),["ApplyDiscountRequestLoyaltyReward"]:c1(),["ApplyDiscountRequestManual"]:c2(),["ApplyDiscountRequestPromotion"]:c3(),["LoyaltyRewardRefRequest"]:c4(),["ManualDiscountRequest"]:c5(),["MoneyValue"]:c6(),["PromotionRefInputPromotionCode"]:c7(),["PromotionRefInputPromotionID"]:c8(),["PromotionRefRequest"]:c9(),["SharedCodec32"]:c10(),["SharedCodec33"]:c11(),["SharedCodec34"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeApplyDiscountRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
