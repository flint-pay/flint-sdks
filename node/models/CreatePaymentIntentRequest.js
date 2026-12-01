import { d368 as c0 } from '../descriptors/data/21.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8301 as c1 } from '../descriptors/data/369.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8171 as c2 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10486 as c3, d10487 as c4 } from '../descriptors/data/492.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10371 as c5 } from '../descriptors/data/486.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8521 as c6 } from '../descriptors/data/382.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8530 as c7 } from '../descriptors/data/383.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9311 as c8 } from '../descriptors/data/427.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10528 as c9, d10529 as c10, d10530 as c11, d10531 as c12, d10532 as c13, d10533 as c14, d10534 as c15, d10535 as c16, d10536 as c17, d10537 as c18, d10538 as c19, d10539 as c20, d10540 as c21, d10541 as c22, d10542 as c23, d10543 as c24 } from '../descriptors/data/495.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d368 as d368 } from '../descriptors/data/21.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d368;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreatePaymentIntentRequest"]:c0(),["MetadataRequest"]:c1(),["MoneyValue"]:c2(),["OrderPaymentSourceCardSelection"]:c3(),["OrderPaymentSourceSelection"]:c4(),["PaymentSplitRequest"]:c5(),["PlatformFeeMoney"]:c6(),["PlatformFeeRequest"]:c7(),["SharedCodec211"]:c8(),["SharedCodec533"]:c9(),["SharedCodec534"]:c10(),["SharedCodec535"]:c11(),["SharedCodec536"]:c12(),["SharedCodec537"]:c13(),["SharedCodec538"]:c14(),["SharedCodec539"]:c15(),["SharedCodec540"]:c16(),["SharedCodec541"]:c17(),["SharedCodec542"]:c18(),["SharedCodec543"]:c19(),["SharedCodec544"]:c20(),["SharedCodec545"]:c21(),["SharedCodec546"]:c22(),["SharedCodec547"]:c23(),["SharedCodec548"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreatePaymentIntentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
