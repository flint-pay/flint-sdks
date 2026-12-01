import { d8180 as c0 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10285 as c1 } from '../descriptors/data/481.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d1485 as c2 } from '../descriptors/data/74.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10380 as c3, d10381 as c4, d10382 as c7, d10383 as c11, d10384 as c12, d10385 as c13, d10386 as c14, d10387 as c26, d10388 as c27, d10389 as c28, d10390 as c29 } from '../descriptors/data/486.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8530 as c5 } from '../descriptors/data/382.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8539 as c6 } from '../descriptors/data/383.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10296 as c8, d10297 as c9, d10305 as c15, d10306 as c16, d10307 as c17 } from '../descriptors/data/482.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9320 as c10 } from '../descriptors/data/427.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10308 as c18, d10309 as c19, d10310 as c20, d10311 as c21, d10312 as c22, d10313 as c23, d10314 as c24, d10315 as c25 } from '../descriptors/data/483.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d1485 as d1485 } from '../descriptors/data/74.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1485;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["OrderGiftCardAllocationAcceptance"]:c1(),["PayOrderRequestPay"]:c2(),["PaymentSourceCredential"]:c3(),["PaymentSplitRequest"]:c4(),["PlatformFeeMoney"]:c5(),["PlatformFeeRequest"]:c6(),["ReaderPaymentSourceTip"]:c7(),["SharedCodec2032"]:c8(),["SharedCodec2033"]:c9(),["SharedCodec211"]:c10(),["SharedCodec2350"]:c11(),["SharedCodec2351"]:c12(),["SharedCodec2352"]:c13(),["SharedCodec2353"]:c14(),["SharedCodec2373"]:c15(),["SharedCodec2374"]:c16(),["SharedCodec2375"]:c17(),["SharedCodec2376"]:c18(),["SharedCodec2377"]:c19(),["SharedCodec2378"]:c20(),["SharedCodec2379"]:c21(),["SharedCodec2380"]:c22(),["SharedCodec2381"]:c23(),["SharedCodec2382"]:c24(),["SharedCodec2383"]:c25(),["SharedCodec334"]:c26(),["SharedCodec336"]:c27(),["SharedCodec337"]:c28(),["SharedCodec338"]:c29()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePayOrderRequestPay(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
