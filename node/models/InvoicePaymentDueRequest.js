import { d10041 as c0 } from '../descriptors/data/463.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9024 as c1, d9025 as c2, d9027 as c3, d9029 as c4 } from '../descriptors/data/406.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10056 as c5, d10057 as c6, d10058 as c7, d10059 as c8, d10060 as c9, d10061 as c10, d10062 as c11 } from '../descriptors/data/464.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10041 as d10041 } from '../descriptors/data/463.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10041;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoicePaymentDueRequest"]:c0(),["SharedCodec1777"]:c1(),["SharedCodec1778"]:c2(),["SharedCodec1780"]:c3(),["SharedCodec1782"]:c4(),["SharedCodec1785"]:c5(),["SharedCodec1786"]:c6(),["SharedCodec1793"]:c7(),["SharedCodec1794"]:c8(),["SharedCodec1795"]:c9(),["SharedCodec1796"]:c10(),["SharedCodec1797"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoicePaymentDueRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
