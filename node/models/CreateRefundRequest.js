import { d403 as c0 } from '../descriptors/data/24.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8635 as c1 } from '../descriptors/data/383.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8505 as c2 } from '../descriptors/data/374.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11290 as c3, d11291 as c4, d11293 as c7, d11294 as c8, d11295 as c9, d11296 as c10, d11297 as c11, d11299 as c13, d11300 as c14, d11301 as c15 } from '../descriptors/data/539.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d10716 as c5, d10717 as c6 } from '../descriptors/data/503.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9658 as c12 } from '../descriptors/data/443.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11302 as c16 } from '../descriptors/data/540.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11313 as c17, d11314 as c18, d11315 as c19, d11316 as c20, d11317 as c21, d11318 as c22, d11319 as c23, d11320 as c24, d11321 as c25 } from '../descriptors/data/541.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d403 as d403 } from '../descriptors/data/24.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d403;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateRefundRequest"]:c0(),["MetadataRequest"]:c1(),["MoneyValue"]:c2(),["RefundAdjustmentAudit"]:c3(),["RefundAdjustmentReasonRequest"]:c4(),["RefundCharge"]:c5(),["RefundDestinations"]:c6(),["RefundLineItem"]:c7(),["RefundLineItemAdjustmentIn"]:c8(),["RefundLineItemAdjustmentRefundIn"]:c9(),["RefundTaxBreakdownRefundIn"]:c10(),["RefundTenderAllocationRequest"]:c11(),["SharedCodec229"]:c12(),["SharedCodec2793"]:c13(),["SharedCodec2794"]:c14(),["SharedCodec2798"]:c15(),["SharedCodec2799"]:c16(),["SharedCodec584"]:c17(),["SharedCodec585"]:c18(),["SharedCodec586"]:c19(),["SharedCodec587"]:c20(),["SharedCodec588"]:c21(),["SharedCodec589"]:c22(),["SharedCodec590"]:c23(),["SharedCodec591"]:c24(),["SplitReversalRequest"]:c25()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateRefundRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
