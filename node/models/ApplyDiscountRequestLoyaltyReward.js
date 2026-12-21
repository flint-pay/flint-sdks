import { d10789 as c0, d10797 as c1 } from '../descriptors/data/508.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10121 as c2 } from '../descriptors/data/467.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c3 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8919 as c4, d8920 as c5, d8921 as c6 } from '../descriptors/data/400.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10852 as c7 } from '../descriptors/data/511.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10789 as d10789 } from '../descriptors/data/508.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10789;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ApplyDiscountRequestLoyaltyReward"]:c0(),["LoyaltyRewardRefRequest"]:c1(),["ManualDiscountRequest"]:c2(),["MoneyValue"]:c3(),["PromotionRefInputPromotionCode"]:c4(),["PromotionRefInputPromotionID"]:c5(),["PromotionRefRequest"]:c6(),["SharedCodec34"]:c7()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeApplyDiscountRequestLoyaltyReward(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
