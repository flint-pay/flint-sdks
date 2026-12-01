import { d368 as c0 } from '../descriptors/data/21.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8310 as c1 } from '../descriptors/data/369.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c2 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10496 as c3, d10497 as c4 } from '../descriptors/data/492.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10381 as c5 } from '../descriptors/data/486.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8530 as c6 } from '../descriptors/data/382.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8539 as c7 } from '../descriptors/data/383.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9320 as c8 } from '../descriptors/data/427.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10538 as c9, d10539 as c10, d10540 as c11, d10541 as c12, d10542 as c13, d10543 as c14, d10544 as c15, d10545 as c16, d10546 as c17, d10547 as c18, d10548 as c19, d10549 as c20, d10550 as c21, d10551 as c22, d10552 as c23, d10553 as c24 } from '../descriptors/data/495.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d368 as d368 } from '../descriptors/data/21.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d368;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreatePaymentIntentRequest"]:c0(),["MetadataRequest"]:c1(),["MoneyValue"]:c2(),["OrderPaymentSourceCardSelection"]:c3(),["OrderPaymentSourceSelection"]:c4(),["PaymentSplitRequest"]:c5(),["PlatformFeeMoney"]:c6(),["PlatformFeeRequest"]:c7(),["SharedCodec211"]:c8(),["SharedCodec533"]:c9(),["SharedCodec534"]:c10(),["SharedCodec535"]:c11(),["SharedCodec536"]:c12(),["SharedCodec537"]:c13(),["SharedCodec538"]:c14(),["SharedCodec539"]:c15(),["SharedCodec540"]:c16(),["SharedCodec541"]:c17(),["SharedCodec542"]:c18(),["SharedCodec543"]:c19(),["SharedCodec544"]:c20(),["SharedCodec545"]:c21(),["SharedCodec546"]:c22(),["SharedCodec547"]:c23(),["SharedCodec548"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreatePaymentIntentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
