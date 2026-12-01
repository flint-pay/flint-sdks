import { d8185 as c0 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10294 as c1 } from '../descriptors/data/482.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d1486 as c2 } from '../descriptors/data/74.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10389 as c3, d10390 as c4, d10391 as c7, d10392 as c11, d10393 as c12, d10394 as c13, d10395 as c14, d10396 as c26, d10397 as c27, d10398 as c28, d10399 as c29 } from '../descriptors/data/487.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8536 as c5 } from '../descriptors/data/382.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8545 as c6 } from '../descriptors/data/383.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10305 as c8, d10306 as c9, d10314 as c15, d10315 as c16, d10316 as c17 } from '../descriptors/data/483.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9330 as c10 } from '../descriptors/data/428.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10317 as c18, d10318 as c19, d10319 as c20, d10320 as c21, d10321 as c22, d10322 as c23, d10323 as c24, d10324 as c25 } from '../descriptors/data/484.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d1486 as d1486 } from '../descriptors/data/74.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1486;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["OrderGiftCardAllocationAcceptance"]:c1(),["PayOrderRequestPay"]:c2(),["PaymentSourceCredential"]:c3(),["PaymentSplitRequest"]:c4(),["PlatformFeeMoney"]:c5(),["PlatformFeeRequest"]:c6(),["ReaderPaymentSourceTip"]:c7(),["SharedCodec2035"]:c8(),["SharedCodec2036"]:c9(),["SharedCodec211"]:c10(),["SharedCodec2352"]:c11(),["SharedCodec2353"]:c12(),["SharedCodec2354"]:c13(),["SharedCodec2355"]:c14(),["SharedCodec2375"]:c15(),["SharedCodec2376"]:c16(),["SharedCodec2377"]:c17(),["SharedCodec2378"]:c18(),["SharedCodec2379"]:c19(),["SharedCodec2380"]:c20(),["SharedCodec2381"]:c21(),["SharedCodec2382"]:c22(),["SharedCodec2383"]:c23(),["SharedCodec2384"]:c24(),["SharedCodec2385"]:c25(),["SharedCodec335"]:c26(),["SharedCodec337"]:c27(),["SharedCodec338"]:c28(),["SharedCodec339"]:c29()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePayOrderRequestPay(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
