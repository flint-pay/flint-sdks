import { d384 as c0 } from '../descriptors/data/22.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8310 as c1 } from '../descriptors/data/369.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c2 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10857 as c3, d10858 as c4, d10860 as c7, d10861 as c8, d10862 as c9, d10863 as c10, d10864 as c11 } from '../descriptors/data/515.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10270 as c5, d10271 as c6 } from '../descriptors/data/480.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9320 as c12 } from '../descriptors/data/427.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10866 as c13, d10867 as c14, d10868 as c15, d10869 as c16 } from '../descriptors/data/516.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10880 as c17, d10881 as c18, d10882 as c19, d10883 as c20, d10884 as c21 } from '../descriptors/data/517.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10885 as c22, d10886 as c23, d10887 as c24, d10888 as c25 } from '../descriptors/data/518.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d384 as d384 } from '../descriptors/data/22.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d384;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateRefundRequest"]:c0(),["MetadataRequest"]:c1(),["MoneyValue"]:c2(),["RefundAdjustmentAudit"]:c3(),["RefundAdjustmentReasonRequest"]:c4(),["RefundCharge"]:c5(),["RefundDestinations"]:c6(),["RefundLineItem"]:c7(),["RefundLineItemAdjustmentIn"]:c8(),["RefundLineItemAdjustmentRefundIn"]:c9(),["RefundTaxBreakdownRefundIn"]:c10(),["RefundTenderAllocationRequest"]:c11(),["SharedCodec211"]:c12(),["SharedCodec2679"]:c13(),["SharedCodec2680"]:c14(),["SharedCodec2684"]:c15(),["SharedCodec2685"]:c16(),["SharedCodec560"]:c17(),["SharedCodec561"]:c18(),["SharedCodec562"]:c19(),["SharedCodec563"]:c20(),["SharedCodec564"]:c21(),["SharedCodec565"]:c22(),["SharedCodec566"]:c23(),["SharedCodec567"]:c24(),["SplitReversalRequest"]:c25()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateRefundRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
