import { d411 as c0 } from '../descriptors/data/24.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8673 as c1 } from '../descriptors/data/385.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c2 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11350 as c3, d11351 as c4, d11353 as c7, d11354 as c8, d11355 as c9, d11356 as c10, d11357 as c11 } from '../descriptors/data/541.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10772 as c5, d10773 as c6 } from '../descriptors/data/506.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11359 as c12, d11360 as c13, d11361 as c14, d11362 as c15, d11363 as c16 } from '../descriptors/data/542.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8663 as c17 } from '../descriptors/data/384.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11374 as c18, d11375 as c19, d11376 as c20, d11377 as c21, d11378 as c22 } from '../descriptors/data/543.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11379 as c23, d11380 as c24, d11381 as c25, d11382 as c26, d11383 as c27, d11384 as c28, d11385 as c29 } from '../descriptors/data/544.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d411 as d411 } from '../descriptors/data/24.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d411;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateRefundRequest"]:c0(),["MetadataRequest"]:c1(),["MoneyValue"]:c2(),["RefundAdjustmentAudit"]:c3(),["RefundAdjustmentReasonRequest"]:c4(),["RefundCharge"]:c5(),["RefundDestinations"]:c6(),["RefundLineItem"]:c7(),["RefundLineItemAdjustmentIn"]:c8(),["RefundLineItemAdjustmentRefundIn"]:c9(),["RefundTaxBreakdownRefundIn"]:c10(),["RefundTenderAllocationRequest"]:c11(),["SharedCodec2825"]:c12(),["SharedCodec2839"]:c13(),["SharedCodec2840"]:c14(),["SharedCodec2844"]:c15(),["SharedCodec2845"]:c16(),["SharedCodec44"]:c17(),["SharedCodec609"]:c18(),["SharedCodec610"]:c19(),["SharedCodec611"]:c20(),["SharedCodec612"]:c21(),["SharedCodec613"]:c22(),["SharedCodec614"]:c23(),["SharedCodec615"]:c24(),["SharedCodec616"]:c25(),["SharedCodec617"]:c26(),["SharedCodec618"]:c27(),["SharedCodec619"]:c28(),["SplitReversalRequest"]:c29()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateRefundRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
