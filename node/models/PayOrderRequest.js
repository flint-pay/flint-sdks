import { d8171 as c0 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10275 as c1 } from '../descriptors/data/481.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10279 as c2, d10282 as c5, d10286 as c10, d10287 as c11, d10294 as c17, d10295 as c18, d10296 as c19, d10297 as c20 } from '../descriptors/data/482.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d1483 as c3 } from '../descriptors/data/74.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10370 as c4, d10371 as c6, d10372 as c9, d10373 as c13, d10374 as c14, d10375 as c15, d10376 as c16, d10377 as c40, d10378 as c41, d10379 as c42, d10380 as c43 } from '../descriptors/data/486.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8521 as c7 } from '../descriptors/data/382.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8530 as c8 } from '../descriptors/data/383.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9311 as c12 } from '../descriptors/data/427.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10298 as c21, d10299 as c22, d10300 as c23, d10301 as c24, d10302 as c25, d10303 as c26, d10304 as c27, d10305 as c28, d10306 as c29, d10307 as c30, d10308 as c31, d10309 as c32, d10310 as c33, d10311 as c34, d10312 as c35, d10313 as c36, d10314 as c37, d10315 as c38, d10316 as c39 } from '../descriptors/data/483.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d1483 as d1483 } from '../descriptors/data/74.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1483;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["OrderGiftCardAllocationAcceptance"]:c1(),["OrderPaymentIntentSelection"]:c2(),["PayOrderRequest"]:c3(),["PaymentSourceCredential"]:c4(),["PaymentSourceCredentialStripePaymentMethod"]:c5(),["PaymentSplitRequest"]:c6(),["PlatformFeeMoney"]:c7(),["PlatformFeeRequest"]:c8(),["ReaderPaymentSourceTip"]:c9(),["SharedCodec2032"]:c10(),["SharedCodec2033"]:c11(),["SharedCodec211"]:c12(),["SharedCodec2350"]:c13(),["SharedCodec2351"]:c14(),["SharedCodec2352"]:c15(),["SharedCodec2353"]:c16(),["SharedCodec2372"]:c17(),["SharedCodec2373"]:c18(),["SharedCodec2374"]:c19(),["SharedCodec2375"]:c20(),["SharedCodec2376"]:c21(),["SharedCodec2377"]:c22(),["SharedCodec2378"]:c23(),["SharedCodec2379"]:c24(),["SharedCodec2380"]:c25(),["SharedCodec2381"]:c26(),["SharedCodec2382"]:c27(),["SharedCodec2383"]:c28(),["SharedCodec2384"]:c29(),["SharedCodec2385"]:c30(),["SharedCodec2386"]:c31(),["SharedCodec2387"]:c32(),["SharedCodec2388"]:c33(),["SharedCodec2389"]:c34(),["SharedCodec2390"]:c35(),["SharedCodec2391"]:c36(),["SharedCodec2392"]:c37(),["SharedCodec2393"]:c38(),["SharedCodec2394"]:c39(),["SharedCodec334"]:c40(),["SharedCodec336"]:c41(),["SharedCodec337"]:c42(),["SharedCodec338"]:c43()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePayOrderRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
