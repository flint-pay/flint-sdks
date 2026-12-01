import { d8180 as c0 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10285 as c1 } from '../descriptors/data/481.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10289 as c2, d10292 as c5, d10296 as c10, d10297 as c11, d10304 as c17, d10305 as c18, d10306 as c19, d10307 as c20 } from '../descriptors/data/482.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d1483 as c3 } from '../descriptors/data/74.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10380 as c4, d10381 as c6, d10382 as c9, d10383 as c13, d10384 as c14, d10385 as c15, d10386 as c16, d10387 as c40, d10388 as c41, d10389 as c42, d10390 as c43 } from '../descriptors/data/486.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8530 as c7 } from '../descriptors/data/382.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8539 as c8 } from '../descriptors/data/383.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9320 as c12 } from '../descriptors/data/427.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10308 as c21, d10309 as c22, d10310 as c23, d10311 as c24, d10312 as c25, d10313 as c26, d10314 as c27, d10315 as c28, d10316 as c29, d10317 as c30, d10318 as c31, d10319 as c32, d10320 as c33, d10321 as c34, d10322 as c35, d10323 as c36, d10324 as c37, d10325 as c38, d10326 as c39 } from '../descriptors/data/483.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d1483 as d1483 } from '../descriptors/data/74.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1483;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["OrderGiftCardAllocationAcceptance"]:c1(),["OrderPaymentIntentSelection"]:c2(),["PayOrderRequest"]:c3(),["PaymentSourceCredential"]:c4(),["PaymentSourceCredentialStripePaymentMethod"]:c5(),["PaymentSplitRequest"]:c6(),["PlatformFeeMoney"]:c7(),["PlatformFeeRequest"]:c8(),["ReaderPaymentSourceTip"]:c9(),["SharedCodec2032"]:c10(),["SharedCodec2033"]:c11(),["SharedCodec211"]:c12(),["SharedCodec2350"]:c13(),["SharedCodec2351"]:c14(),["SharedCodec2352"]:c15(),["SharedCodec2353"]:c16(),["SharedCodec2372"]:c17(),["SharedCodec2373"]:c18(),["SharedCodec2374"]:c19(),["SharedCodec2375"]:c20(),["SharedCodec2376"]:c21(),["SharedCodec2377"]:c22(),["SharedCodec2378"]:c23(),["SharedCodec2379"]:c24(),["SharedCodec2380"]:c25(),["SharedCodec2381"]:c26(),["SharedCodec2382"]:c27(),["SharedCodec2383"]:c28(),["SharedCodec2384"]:c29(),["SharedCodec2385"]:c30(),["SharedCodec2386"]:c31(),["SharedCodec2387"]:c32(),["SharedCodec2388"]:c33(),["SharedCodec2389"]:c34(),["SharedCodec2390"]:c35(),["SharedCodec2391"]:c36(),["SharedCodec2392"]:c37(),["SharedCodec2393"]:c38(),["SharedCodec2394"]:c39(),["SharedCodec334"]:c40(),["SharedCodec336"]:c41(),["SharedCodec337"]:c42(),["SharedCodec338"]:c43()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePayOrderRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
