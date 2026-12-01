import { d368 as c0 } from '../descriptors/data/21.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8315 as c1 } from '../descriptors/data/369.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8185 as c2 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10505 as c3, d10506 as c4 } from '../descriptors/data/493.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10390 as c5 } from '../descriptors/data/487.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8536 as c6 } from '../descriptors/data/382.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8545 as c7 } from '../descriptors/data/383.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9330 as c8 } from '../descriptors/data/428.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10547 as c9, d10548 as c10, d10549 as c11, d10550 as c12, d10551 as c13, d10552 as c14, d10553 as c15, d10554 as c16, d10555 as c17, d10556 as c18, d10557 as c19, d10558 as c20, d10559 as c21, d10560 as c22, d10561 as c23, d10562 as c24 } from '../descriptors/data/496.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d368 as d368 } from '../descriptors/data/21.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d368;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreatePaymentIntentRequest"]:c0(),["MetadataRequest"]:c1(),["MoneyValue"]:c2(),["OrderPaymentSourceCardSelection"]:c3(),["OrderPaymentSourceSelection"]:c4(),["PaymentSplitRequest"]:c5(),["PlatformFeeMoney"]:c6(),["PlatformFeeRequest"]:c7(),["SharedCodec211"]:c8(),["SharedCodec534"]:c9(),["SharedCodec535"]:c10(),["SharedCodec536"]:c11(),["SharedCodec537"]:c12(),["SharedCodec538"]:c13(),["SharedCodec539"]:c14(),["SharedCodec540"]:c15(),["SharedCodec541"]:c16(),["SharedCodec542"]:c17(),["SharedCodec543"]:c18(),["SharedCodec544"]:c19(),["SharedCodec545"]:c20(),["SharedCodec546"]:c21(),["SharedCodec547"]:c22(),["SharedCodec548"]:c23(),["SharedCodec549"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreatePaymentIntentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
