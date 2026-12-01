import { d8180 as c0 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8548 as c1 } from '../descriptors/data/383.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10571 as c2 } from '../descriptors/data/497.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8530 as c3 } from '../descriptors/data/382.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10587 as c4 } from '../descriptors/data/498.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10592 as c5, d10593 as c6, d10596 as c7, d10597 as c8, d10598 as c9, d10599 as c10, d10600 as c11 } from '../descriptors/data/499.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10605 as c12 } from '../descriptors/data/500.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10606 as c13, d10607 as c14, d10608 as c15 } from '../descriptors/data/501.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10571 as d10571 } from '../descriptors/data/497.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10571;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["OrderLineItemTaxRequest"]:c1(),["PaymentLinkLineItemRequest"]:c2(),["PlatformFeeMoney"]:c3(),["SharedCodec2244"]:c4(),["SharedCodec2249"]:c5(),["SharedCodec2250"]:c6(),["SharedCodec2269"]:c7(),["SharedCodec2270"]:c8(),["SharedCodec2271"]:c9(),["SharedCodec2272"]:c10(),["SharedCodec2273"]:c11(),["SharedCodec2280"]:c12(),["SharedCodec2281"]:c13(),["SharedCodec2282"]:c14(),["SharedCodec2283"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePaymentLinkLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
