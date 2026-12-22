import { d22 as c0 } from '../descriptors/data/0.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10774 as c1 } from '../descriptors/data/506.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10775 as c2, d10776 as c3, d10782 as c4 } from '../descriptors/data/507.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10099 as c5 } from '../descriptors/data/466.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c6 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8903 as c7, d8904 as c8, d8905 as c9 } from '../descriptors/data/399.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10128 as c10, d10129 as c11 } from '../descriptors/data/467.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10837 as c12 } from '../descriptors/data/510.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d22 as d22 } from '../descriptors/data/0.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d22;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ApplyDiscountRequest"]:c0(),["ApplyDiscountRequestLoyaltyReward"]:c1(),["ApplyDiscountRequestManual"]:c2(),["ApplyDiscountRequestPromotion"]:c3(),["LoyaltyRewardRefRequest"]:c4(),["ManualDiscountRequest"]:c5(),["MoneyValue"]:c6(),["PromotionRefInputPromotionCode"]:c7(),["PromotionRefInputPromotionID"]:c8(),["PromotionRefRequest"]:c9(),["SharedCodec32"]:c10(),["SharedCodec33"]:c11(),["SharedCodec34"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeApplyDiscountRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
