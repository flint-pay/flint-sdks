import { d8171 as c0 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8539 as c1 } from '../descriptors/data/383.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10560 as c2 } from '../descriptors/data/497.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8521 as c3 } from '../descriptors/data/382.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10577 as c4 } from '../descriptors/data/498.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10582 as c5, d10583 as c6, d10586 as c7, d10587 as c8, d10588 as c9, d10589 as c10, d10590 as c11 } from '../descriptors/data/499.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10591 as c12, d10592 as c13, d10593 as c14, d10594 as c15 } from '../descriptors/data/500.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10560 as d10560 } from '../descriptors/data/497.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10560;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["OrderLineItemTaxRequest"]:c1(),["PaymentLinkLineItemPatchRequest"]:c2(),["PlatformFeeMoney"]:c3(),["SharedCodec2244"]:c4(),["SharedCodec2249"]:c5(),["SharedCodec2250"]:c6(),["SharedCodec2269"]:c7(),["SharedCodec2270"]:c8(),["SharedCodec2271"]:c9(),["SharedCodec2272"]:c10(),["SharedCodec2273"]:c11(),["SharedCodec2274"]:c12(),["SharedCodec2275"]:c13(),["SharedCodec2276"]:c14(),["SharedCodec2277"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePaymentLinkLineItemPatchRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
