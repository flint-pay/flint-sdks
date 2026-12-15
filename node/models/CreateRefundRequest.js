import { d405 as c0 } from '../descriptors/data/24.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8660 as c1 } from '../descriptors/data/385.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c2 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11335 as c3, d11336 as c4, d11338 as c7, d11339 as c8, d11340 as c9, d11341 as c10, d11342 as c11, d11344 as c13 } from '../descriptors/data/542.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10754 as c5, d10755 as c6 } from '../descriptors/data/506.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9693 as c12 } from '../descriptors/data/445.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11345 as c14, d11346 as c15, d11347 as c16, d11348 as c17 } from '../descriptors/data/543.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11359 as c18, d11360 as c19, d11361 as c20, d11362 as c21, d11363 as c22, d11364 as c23, d11365 as c24, d11366 as c25, d11367 as c26 } from '../descriptors/data/544.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11368 as c27, d11369 as c28, d11370 as c29 } from '../descriptors/data/545.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d405 as d405 } from '../descriptors/data/24.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d405;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateRefundRequest"]:c0(),["MetadataRequest"]:c1(),["MoneyValue"]:c2(),["RefundAdjustmentAudit"]:c3(),["RefundAdjustmentReasonRequest"]:c4(),["RefundCharge"]:c5(),["RefundDestinations"]:c6(),["RefundLineItem"]:c7(),["RefundLineItemAdjustmentIn"]:c8(),["RefundLineItemAdjustmentRefundIn"]:c9(),["RefundTaxBreakdownRefundIn"]:c10(),["RefundTenderAllocationRequest"]:c11(),["SharedCodec229"]:c12(),["SharedCodec2795"]:c13(),["SharedCodec2809"]:c14(),["SharedCodec2810"]:c15(),["SharedCodec2814"]:c16(),["SharedCodec2815"]:c17(),["SharedCodec593"]:c18(),["SharedCodec594"]:c19(),["SharedCodec595"]:c20(),["SharedCodec596"]:c21(),["SharedCodec597"]:c22(),["SharedCodec598"]:c23(),["SharedCodec599"]:c24(),["SharedCodec600"]:c25(),["SharedCodec601"]:c26(),["SharedCodec602"]:c27(),["SharedCodec603"]:c28(),["SplitReversalRequest"]:c29()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateRefundRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
