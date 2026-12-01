import { d384 as c0 } from '../descriptors/data/22.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8301 as c1 } from '../descriptors/data/369.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8171 as c2 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10846 as c3, d10847 as c4, d10849 as c7, d10850 as c8, d10851 as c9, d10852 as c10, d10853 as c11 } from '../descriptors/data/515.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10260 as c5, d10261 as c6 } from '../descriptors/data/480.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9311 as c12 } from '../descriptors/data/427.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10855 as c13, d10856 as c14, d10857 as c15, d10858 as c16 } from '../descriptors/data/516.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10869 as c17, d10870 as c18, d10871 as c19, d10872 as c20, d10873 as c21 } from '../descriptors/data/517.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10874 as c22, d10875 as c23, d10876 as c24, d10877 as c25 } from '../descriptors/data/518.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d384 as d384 } from '../descriptors/data/22.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d384;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateRefundRequest"]:c0(),["MetadataRequest"]:c1(),["MoneyValue"]:c2(),["RefundAdjustmentAudit"]:c3(),["RefundAdjustmentReasonRequest"]:c4(),["RefundCharge"]:c5(),["RefundDestinations"]:c6(),["RefundLineItem"]:c7(),["RefundLineItemAdjustmentIn"]:c8(),["RefundLineItemAdjustmentRefundIn"]:c9(),["RefundTaxBreakdownRefundIn"]:c10(),["RefundTenderAllocationRequest"]:c11(),["SharedCodec211"]:c12(),["SharedCodec2679"]:c13(),["SharedCodec2680"]:c14(),["SharedCodec2684"]:c15(),["SharedCodec2685"]:c16(),["SharedCodec560"]:c17(),["SharedCodec561"]:c18(),["SharedCodec562"]:c19(),["SharedCodec563"]:c20(),["SharedCodec564"]:c21(),["SharedCodec565"]:c22(),["SharedCodec566"]:c23(),["SharedCodec567"]:c24(),["SplitReversalRequest"]:c25()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateRefundRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
