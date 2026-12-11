import { d8505 as c0 } from '../descriptors/data/374.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8875 as c1 } from '../descriptors/data/398.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11028 as c2 } from '../descriptors/data/521.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8857 as c3 } from '../descriptors/data/397.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11044 as c4 } from '../descriptors/data/522.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11049 as c5, d11050 as c6, d11053 as c7, d11054 as c8, d11055 as c9, d11056 as c10, d11057 as c11 } from '../descriptors/data/523.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11062 as c12 } from '../descriptors/data/524.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11063 as c13, d11064 as c14, d11065 as c15 } from '../descriptors/data/525.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11028 as d11028 } from '../descriptors/data/521.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11028;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["OrderLineItemTaxRequest"]:c1(),["PaymentLinkLineItemRequest"]:c2(),["PlatformFeeMoney"]:c3(),["SharedCodec2373"]:c4(),["SharedCodec2378"]:c5(),["SharedCodec2379"]:c6(),["SharedCodec2398"]:c7(),["SharedCodec2399"]:c8(),["SharedCodec2400"]:c9(),["SharedCodec2401"]:c10(),["SharedCodec2402"]:c11(),["SharedCodec2409"]:c12(),["SharedCodec2410"]:c13(),["SharedCodec2411"]:c14(),["SharedCodec2412"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePaymentLinkLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
