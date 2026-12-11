import { d10051 as c0, d10052 as c1, d10055 as c3 } from '../descriptors/data/463.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9973 as c2 } from '../descriptors/data/460.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8505 as c4 } from '../descriptors/data/374.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8854 as c5, d8855 as c6, d8856 as c7 } from '../descriptors/data/397.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10084 as c8, d10085 as c9 } from '../descriptors/data/465.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9973 as d9973 } from '../descriptors/data/460.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9973;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateOrderDiscountManual"]:c0(),["CreateOrderDiscountPromotion"]:c1(),["InvoiceOrderDiscount"]:c2(),["ManualDiscountRequest"]:c3(),["MoneyValue"]:c4(),["PromotionRefInputPromotionCode"]:c5(),["PromotionRefInputPromotionID"]:c6(),["PromotionRefRequest"]:c7(),["SharedCodec32"]:c8(),["SharedCodec33"]:c9()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoiceOrderDiscount(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
