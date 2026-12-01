import { d8180 as c0 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10285 as c1 } from '../descriptors/data/481.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10289 as c2, d10296 as c6, d10297 as c7, d10305 as c12, d10306 as c13, d10307 as c14 } from '../descriptors/data/482.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d1484 as c3 } from '../descriptors/data/74.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10380 as c4, d10382 as c5, d10383 as c8, d10384 as c9, d10385 as c10, d10386 as c11, d10387 as c23, d10388 as c24, d10389 as c25, d10390 as c26 } from '../descriptors/data/486.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10308 as c15, d10309 as c16, d10317 as c17, d10318 as c18, d10319 as c19, d10320 as c20, d10321 as c21, d10322 as c22 } from '../descriptors/data/483.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d1484 as d1484 } from '../descriptors/data/74.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1484;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["OrderGiftCardAllocationAcceptance"]:c1(),["OrderPaymentIntentSelection"]:c2(),["PayOrderRequestConfirmPaymentIntents"]:c3(),["PaymentSourceCredential"]:c4(),["ReaderPaymentSourceTip"]:c5(),["SharedCodec2032"]:c6(),["SharedCodec2033"]:c7(),["SharedCodec2350"]:c8(),["SharedCodec2351"]:c9(),["SharedCodec2352"]:c10(),["SharedCodec2353"]:c11(),["SharedCodec2373"]:c12(),["SharedCodec2374"]:c13(),["SharedCodec2375"]:c14(),["SharedCodec2376"]:c15(),["SharedCodec2377"]:c16(),["SharedCodec2385"]:c17(),["SharedCodec2386"]:c18(),["SharedCodec2387"]:c19(),["SharedCodec2388"]:c20(),["SharedCodec2389"]:c21(),["SharedCodec2390"]:c22(),["SharedCodec334"]:c23(),["SharedCodec336"]:c24(),["SharedCodec337"]:c25(),["SharedCodec338"]:c26()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePayOrderRequestConfirmPaymentIntents(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
