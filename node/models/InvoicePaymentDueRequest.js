import { d10041 as c0 } from '../descriptors/data/463.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9026 as c1, d9027 as c2, d9029 as c3, d9031 as c4 } from '../descriptors/data/406.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10056 as c5, d10057 as c6, d10058 as c7, d10059 as c8, d10060 as c9, d10061 as c10, d10062 as c11 } from '../descriptors/data/464.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10041 as d10041 } from '../descriptors/data/463.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10041;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoicePaymentDueRequest"]:c0(),["SharedCodec1772"]:c1(),["SharedCodec1773"]:c2(),["SharedCodec1775"]:c3(),["SharedCodec1777"]:c4(),["SharedCodec1780"]:c5(),["SharedCodec1781"]:c6(),["SharedCodec1788"]:c7(),["SharedCodec1789"]:c8(),["SharedCodec1790"]:c9(),["SharedCodec1791"]:c10(),["SharedCodec1792"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoicePaymentDueRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
