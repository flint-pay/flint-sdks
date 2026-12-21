import { d9375 as c0, d9376 as c12 } from '../descriptors/data/425.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8554 as c1 } from '../descriptors/data/376.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d1590 as c2 } from '../descriptors/data/79.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10506 as c3 } from '../descriptors/data/491.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10828 as c4, d10829 as c5, d10830 as c6, d10831 as c7, d10832 as c8, d10848 as c9 } from '../descriptors/data/510.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10849 as c10, d10850 as c11 } from '../descriptors/data/511.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d1590 as d1590 } from '../descriptors/data/79.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1590;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryAddressRequest"]:c0(),["MoneyValue"]:c1(),["PayOrderRequestSetup"]:c2(),["PaymentSourceCredentialStripePaymentMethod"]:c3(),["SharedCodec2546"]:c4(),["SharedCodec2547"]:c5(),["SharedCodec2548"]:c6(),["SharedCodec2549"]:c7(),["SharedCodec2550"]:c8(),["SharedCodec2566"]:c9(),["SharedCodec2567"]:c10(),["SharedCodec2568"]:c11(),["SharedCodec861"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePayOrderRequestSetup(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
