import { d8171 as c0 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10275 as c1 } from '../descriptors/data/481.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d1485 as c2 } from '../descriptors/data/74.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10370 as c3, d10371 as c4, d10372 as c7, d10373 as c11, d10374 as c12, d10375 as c13, d10376 as c14, d10377 as c26, d10378 as c27, d10379 as c28, d10380 as c29 } from '../descriptors/data/486.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8521 as c5 } from '../descriptors/data/382.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8530 as c6 } from '../descriptors/data/383.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10286 as c8, d10287 as c9, d10295 as c15, d10296 as c16, d10297 as c17 } from '../descriptors/data/482.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9311 as c10 } from '../descriptors/data/427.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10298 as c18, d10299 as c19, d10300 as c20, d10301 as c21, d10302 as c22, d10303 as c23, d10304 as c24, d10305 as c25 } from '../descriptors/data/483.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d1485 as d1485 } from '../descriptors/data/74.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1485;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["OrderGiftCardAllocationAcceptance"]:c1(),["PayOrderRequestPay"]:c2(),["PaymentSourceCredential"]:c3(),["PaymentSplitRequest"]:c4(),["PlatformFeeMoney"]:c5(),["PlatformFeeRequest"]:c6(),["ReaderPaymentSourceTip"]:c7(),["SharedCodec2032"]:c8(),["SharedCodec2033"]:c9(),["SharedCodec211"]:c10(),["SharedCodec2350"]:c11(),["SharedCodec2351"]:c12(),["SharedCodec2352"]:c13(),["SharedCodec2353"]:c14(),["SharedCodec2373"]:c15(),["SharedCodec2374"]:c16(),["SharedCodec2375"]:c17(),["SharedCodec2376"]:c18(),["SharedCodec2377"]:c19(),["SharedCodec2378"]:c20(),["SharedCodec2379"]:c21(),["SharedCodec2380"]:c22(),["SharedCodec2381"]:c23(),["SharedCodec2382"]:c24(),["SharedCodec2383"]:c25(),["SharedCodec334"]:c26(),["SharedCodec336"]:c27(),["SharedCodec337"]:c28(),["SharedCodec338"]:c29()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePayOrderRequestPay(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
