import { d8185 as c0 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10294 as c1 } from '../descriptors/data/482.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10298 as c2, d10301 as c5, d10305 as c10, d10306 as c11, d10313 as c17, d10314 as c18, d10315 as c19, d10316 as c20 } from '../descriptors/data/483.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d1484 as c3 } from '../descriptors/data/74.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10389 as c4, d10390 as c6, d10391 as c9, d10392 as c13, d10393 as c14, d10394 as c15, d10395 as c16, d10396 as c40, d10397 as c41, d10398 as c42, d10399 as c43 } from '../descriptors/data/487.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8536 as c7 } from '../descriptors/data/382.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8545 as c8 } from '../descriptors/data/383.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9330 as c12 } from '../descriptors/data/428.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10317 as c21, d10318 as c22, d10319 as c23, d10320 as c24, d10321 as c25, d10322 as c26, d10323 as c27, d10324 as c28, d10325 as c29, d10326 as c30, d10327 as c31, d10328 as c32, d10329 as c33, d10330 as c34, d10331 as c35, d10332 as c36, d10333 as c37, d10334 as c38, d10335 as c39 } from '../descriptors/data/484.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d1484 as d1484 } from '../descriptors/data/74.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1484;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["OrderGiftCardAllocationAcceptance"]:c1(),["OrderPaymentIntentSelection"]:c2(),["PayOrderRequest"]:c3(),["PaymentSourceCredential"]:c4(),["PaymentSourceCredentialStripePaymentMethod"]:c5(),["PaymentSplitRequest"]:c6(),["PlatformFeeMoney"]:c7(),["PlatformFeeRequest"]:c8(),["ReaderPaymentSourceTip"]:c9(),["SharedCodec2035"]:c10(),["SharedCodec2036"]:c11(),["SharedCodec211"]:c12(),["SharedCodec2352"]:c13(),["SharedCodec2353"]:c14(),["SharedCodec2354"]:c15(),["SharedCodec2355"]:c16(),["SharedCodec2374"]:c17(),["SharedCodec2375"]:c18(),["SharedCodec2376"]:c19(),["SharedCodec2377"]:c20(),["SharedCodec2378"]:c21(),["SharedCodec2379"]:c22(),["SharedCodec2380"]:c23(),["SharedCodec2381"]:c24(),["SharedCodec2382"]:c25(),["SharedCodec2383"]:c26(),["SharedCodec2384"]:c27(),["SharedCodec2385"]:c28(),["SharedCodec2386"]:c29(),["SharedCodec2387"]:c30(),["SharedCodec2388"]:c31(),["SharedCodec2389"]:c32(),["SharedCodec2390"]:c33(),["SharedCodec2391"]:c34(),["SharedCodec2392"]:c35(),["SharedCodec2393"]:c36(),["SharedCodec2394"]:c37(),["SharedCodec2395"]:c38(),["SharedCodec2396"]:c39(),["SharedCodec335"]:c40(),["SharedCodec337"]:c41(),["SharedCodec338"]:c42(),["SharedCodec339"]:c43()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePayOrderRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
