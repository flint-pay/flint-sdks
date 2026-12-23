import { d411 as c0 } from '../descriptors/data/24.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8673 as c1 } from '../descriptors/data/385.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c2 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11349 as c3, d11350 as c4, d11352 as c7, d11353 as c8, d11354 as c9, d11355 as c10, d11356 as c11 } from '../descriptors/data/540.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10771 as c5, d10772 as c6 } from '../descriptors/data/505.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11358 as c12, d11359 as c13, d11360 as c14, d11361 as c15, d11362 as c16 } from '../descriptors/data/541.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8663 as c17 } from '../descriptors/data/384.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11373 as c18, d11374 as c19, d11375 as c20, d11376 as c21, d11377 as c22 } from '../descriptors/data/542.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11378 as c23, d11379 as c24, d11380 as c25, d11381 as c26, d11382 as c27, d11383 as c28, d11384 as c29 } from '../descriptors/data/543.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d411 as d411 } from '../descriptors/data/24.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d411;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateRefundRequest"]:c0(),["MetadataRequest"]:c1(),["MoneyValue"]:c2(),["RefundAdjustmentAudit"]:c3(),["RefundAdjustmentReasonRequest"]:c4(),["RefundCharge"]:c5(),["RefundDestinations"]:c6(),["RefundLineItem"]:c7(),["RefundLineItemAdjustmentIn"]:c8(),["RefundLineItemAdjustmentRefundIn"]:c9(),["RefundTaxBreakdownRefundIn"]:c10(),["RefundTenderAllocationRequest"]:c11(),["SharedCodec2824"]:c12(),["SharedCodec2838"]:c13(),["SharedCodec2839"]:c14(),["SharedCodec2843"]:c15(),["SharedCodec2844"]:c16(),["SharedCodec44"]:c17(),["SharedCodec611"]:c18(),["SharedCodec612"]:c19(),["SharedCodec613"]:c20(),["SharedCodec614"]:c21(),["SharedCodec615"]:c22(),["SharedCodec616"]:c23(),["SharedCodec617"]:c24(),["SharedCodec618"]:c25(),["SharedCodec619"]:c26(),["SharedCodec620"]:c27(),["SharedCodec621"]:c28(),["SplitReversalRequest"]:c29()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateRefundRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
