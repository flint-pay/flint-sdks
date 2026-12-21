import { d10793 as c0, d10794 as c1, d10796 as c4 } from '../descriptors/data/508.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10116 as c2, d10117 as c3 } from '../descriptors/data/466.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10120 as c5 } from '../descriptors/data/467.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8552 as c6 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8919 as c7, d8920 as c8, d8921 as c9 } from '../descriptors/data/400.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10149 as c10, d10150 as c11 } from '../descriptors/data/468.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10851 as c12 } from '../descriptors/data/511.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10793 as d10793 } from '../descriptors/data/508.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10793;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateOrderDiscount"]:c0(),["CreateOrderDiscountLoyaltyReward"]:c1(),["CreateOrderDiscountManual"]:c2(),["CreateOrderDiscountPromotion"]:c3(),["LoyaltyRewardRefRequest"]:c4(),["ManualDiscountRequest"]:c5(),["MoneyValue"]:c6(),["PromotionRefInputPromotionCode"]:c7(),["PromotionRefInputPromotionID"]:c8(),["PromotionRefRequest"]:c9(),["SharedCodec32"]:c10(),["SharedCodec33"]:c11(),["SharedCodec34"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateOrderDiscount(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
