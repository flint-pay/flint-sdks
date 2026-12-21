import { d413 as c0 } from '../descriptors/data/24.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8688 as c1 } from '../descriptors/data/386.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c2 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11374 as c3, d11375 as c4, d11377 as c7, d11378 as c8, d11379 as c9, d11380 as c10, d11381 as c11 } from '../descriptors/data/544.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10787 as c5, d10788 as c6 } from '../descriptors/data/507.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11383 as c12, d11384 as c13, d11385 as c14, d11386 as c15, d11387 as c16 } from '../descriptors/data/545.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8678 as c17 } from '../descriptors/data/385.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11398 as c18, d11399 as c19, d11400 as c20, d11401 as c21, d11402 as c22, d11403 as c23, d11404 as c24, d11405 as c25, d11406 as c26 } from '../descriptors/data/546.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11407 as c27, d11408 as c28, d11409 as c29 } from '../descriptors/data/547.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d413 as d413 } from '../descriptors/data/24.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d413;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateRefundRequest"]:c0(),["MetadataRequest"]:c1(),["MoneyValue"]:c2(),["RefundAdjustmentAudit"]:c3(),["RefundAdjustmentReasonRequest"]:c4(),["RefundCharge"]:c5(),["RefundDestinations"]:c6(),["RefundLineItem"]:c7(),["RefundLineItemAdjustmentIn"]:c8(),["RefundLineItemAdjustmentRefundIn"]:c9(),["RefundTaxBreakdownRefundIn"]:c10(),["RefundTenderAllocationRequest"]:c11(),["SharedCodec2829"]:c12(),["SharedCodec2843"]:c13(),["SharedCodec2844"]:c14(),["SharedCodec2848"]:c15(),["SharedCodec2849"]:c16(),["SharedCodec47"]:c17(),["SharedCodec611"]:c18(),["SharedCodec612"]:c19(),["SharedCodec613"]:c20(),["SharedCodec614"]:c21(),["SharedCodec615"]:c22(),["SharedCodec616"]:c23(),["SharedCodec617"]:c24(),["SharedCodec618"]:c25(),["SharedCodec619"]:c26(),["SharedCodec620"]:c27(),["SharedCodec621"]:c28(),["SplitReversalRequest"]:c29()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateRefundRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
