import { d10761 as c0, d10762 as c1, d10764 as c4 } from '../descriptors/data/507.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10086 as c2, d10087 as c3 } from '../descriptors/data/465.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10090 as c5 } from '../descriptors/data/466.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c6 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8890 as c7, d8891 as c8, d8892 as c9 } from '../descriptors/data/399.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10119 as c10, d10120 as c11 } from '../descriptors/data/467.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10840 as c12 } from '../descriptors/data/510.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10761 as d10761 } from '../descriptors/data/507.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10761;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateOrderDiscount"]:c0(),["CreateOrderDiscountLoyaltyReward"]:c1(),["CreateOrderDiscountManual"]:c2(),["CreateOrderDiscountPromotion"]:c3(),["LoyaltyRewardRefRequest"]:c4(),["ManualDiscountRequest"]:c5(),["MoneyValue"]:c6(),["PromotionRefInputPromotionCode"]:c7(),["PromotionRefInputPromotionID"]:c8(),["PromotionRefRequest"]:c9(),["SharedCodec32"]:c10(),["SharedCodec33"]:c11(),["SharedCodec34"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateOrderDiscount(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
