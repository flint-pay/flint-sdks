import { d8171 as c0 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10275 as c1 } from '../descriptors/data/481.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10279 as c2, d10286 as c6, d10287 as c7, d10295 as c12, d10296 as c13, d10297 as c14 } from '../descriptors/data/482.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d1484 as c3 } from '../descriptors/data/74.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10370 as c4, d10372 as c5, d10373 as c8, d10374 as c9, d10375 as c10, d10376 as c11, d10377 as c23, d10378 as c24, d10379 as c25, d10380 as c26 } from '../descriptors/data/486.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10298 as c15, d10299 as c16, d10307 as c17, d10308 as c18, d10309 as c19, d10310 as c20, d10311 as c21, d10312 as c22 } from '../descriptors/data/483.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d1484 as d1484 } from '../descriptors/data/74.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1484;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["OrderGiftCardAllocationAcceptance"]:c1(),["OrderPaymentIntentSelection"]:c2(),["PayOrderRequestConfirmPaymentIntents"]:c3(),["PaymentSourceCredential"]:c4(),["ReaderPaymentSourceTip"]:c5(),["SharedCodec2032"]:c6(),["SharedCodec2033"]:c7(),["SharedCodec2350"]:c8(),["SharedCodec2351"]:c9(),["SharedCodec2352"]:c10(),["SharedCodec2353"]:c11(),["SharedCodec2373"]:c12(),["SharedCodec2374"]:c13(),["SharedCodec2375"]:c14(),["SharedCodec2376"]:c15(),["SharedCodec2377"]:c16(),["SharedCodec2385"]:c17(),["SharedCodec2386"]:c18(),["SharedCodec2387"]:c19(),["SharedCodec2388"]:c20(),["SharedCodec2389"]:c21(),["SharedCodec2390"]:c22(),["SharedCodec334"]:c23(),["SharedCodec336"]:c24(),["SharedCodec337"]:c25(),["SharedCodec338"]:c26()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePayOrderRequestConfirmPaymentIntents(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
