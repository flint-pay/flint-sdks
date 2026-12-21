import { d413 as c0 } from '../descriptors/data/24.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8696 as c1 } from '../descriptors/data/387.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c2 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11380 as c3, d11381 as c4, d11383 as c7, d11384 as c8, d11385 as c9, d11386 as c10, d11387 as c11 } from '../descriptors/data/545.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10793 as c5, d10794 as c6 } from '../descriptors/data/508.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11389 as c12, d11390 as c13, d11391 as c14, d11392 as c15, d11393 as c16 } from '../descriptors/data/546.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8686 as c17 } from '../descriptors/data/386.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11404 as c18, d11405 as c19, d11406 as c20, d11407 as c21, d11408 as c22, d11409 as c23, d11410 as c24, d11411 as c25, d11412 as c26 } from '../descriptors/data/547.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d11413 as c27, d11414 as c28, d11415 as c29 } from '../descriptors/data/548.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d413 as d413 } from '../descriptors/data/24.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d413;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateRefundRequest"]:c0(),["MetadataRequest"]:c1(),["MoneyValue"]:c2(),["RefundAdjustmentAudit"]:c3(),["RefundAdjustmentReasonRequest"]:c4(),["RefundCharge"]:c5(),["RefundDestinations"]:c6(),["RefundLineItem"]:c7(),["RefundLineItemAdjustmentIn"]:c8(),["RefundLineItemAdjustmentRefundIn"]:c9(),["RefundTaxBreakdownRefundIn"]:c10(),["RefundTenderAllocationRequest"]:c11(),["SharedCodec2825"]:c12(),["SharedCodec2839"]:c13(),["SharedCodec2840"]:c14(),["SharedCodec2844"]:c15(),["SharedCodec2845"]:c16(),["SharedCodec47"]:c17(),["SharedCodec611"]:c18(),["SharedCodec612"]:c19(),["SharedCodec613"]:c20(),["SharedCodec614"]:c21(),["SharedCodec615"]:c22(),["SharedCodec616"]:c23(),["SharedCodec617"]:c24(),["SharedCodec618"]:c25(),["SharedCodec619"]:c26(),["SharedCodec620"]:c27(),["SharedCodec621"]:c28(),["SplitReversalRequest"]:c29()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateRefundRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
