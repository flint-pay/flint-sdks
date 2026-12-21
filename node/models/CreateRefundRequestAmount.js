import { d414 as c0 } from '../descriptors/data/24.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8688 as c1 } from '../descriptors/data/386.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c2 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11374 as c3, d11375 as c4, d11377 as c7, d11378 as c8, d11379 as c9, d11380 as c10, d11381 as c11 } from '../descriptors/data/544.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10787 as c5, d10788 as c6 } from '../descriptors/data/507.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11383 as c12, d11384 as c13, d11385 as c14, d11386 as c15, d11387 as c16 } from '../descriptors/data/545.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8678 as c17 } from '../descriptors/data/385.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11399 as c18, d11400 as c19, d11402 as c20, d11403 as c21 } from '../descriptors/data/546.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11409 as c22 } from '../descriptors/data/547.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d414 as d414 } from '../descriptors/data/24.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d414;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateRefundRequestAmount"]:c0(),["MetadataRequest"]:c1(),["MoneyValue"]:c2(),["RefundAdjustmentAudit"]:c3(),["RefundAdjustmentReasonRequest"]:c4(),["RefundCharge"]:c5(),["RefundDestinations"]:c6(),["RefundLineItem"]:c7(),["RefundLineItemAdjustmentIn"]:c8(),["RefundLineItemAdjustmentRefundIn"]:c9(),["RefundTaxBreakdownRefundIn"]:c10(),["RefundTenderAllocationRequest"]:c11(),["SharedCodec2829"]:c12(),["SharedCodec2843"]:c13(),["SharedCodec2844"]:c14(),["SharedCodec2848"]:c15(),["SharedCodec2849"]:c16(),["SharedCodec47"]:c17(),["SharedCodec612"]:c18(),["SharedCodec613"]:c19(),["SharedCodec615"]:c20(),["SharedCodec616"]:c21(),["SplitReversalRequest"]:c22()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateRefundRequestAmount(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
