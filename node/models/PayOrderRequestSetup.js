import { d8171 as c0 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d1487 as c1 } from '../descriptors/data/75.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10282 as c2, d10295 as c3, d10296 as c4, d10297 as c5 } from '../descriptors/data/482.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10298 as c6, d10299 as c7, d10314 as c8, d10315 as c9 } from '../descriptors/data/483.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d1487 as d1487 } from '../descriptors/data/75.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1487;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PayOrderRequestSetup"]:c1(),["PaymentSourceCredentialStripePaymentMethod"]:c2(),["SharedCodec2373"]:c3(),["SharedCodec2374"]:c4(),["SharedCodec2375"]:c5(),["SharedCodec2376"]:c6(),["SharedCodec2377"]:c7(),["SharedCodec2392"]:c8(),["SharedCodec2393"]:c9()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePayOrderRequestSetup(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
