import { d9643 as c0, d9658 as c5 } from '../descriptors/data/444.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8639 as c1, d8640 as c2, d8642 as c3, d8644 as c4 } from '../descriptors/data/388.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9659 as c6, d9660 as c7, d9661 as c8, d9662 as c9, d9663 as c10, d9664 as c11 } from '../descriptors/data/445.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9643 as d9643 } from '../descriptors/data/444.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9643;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoicePaymentDueRequest"]:c0(),["SharedCodec1711"]:c1(),["SharedCodec1712"]:c2(),["SharedCodec1714"]:c3(),["SharedCodec1716"]:c4(),["SharedCodec1719"]:c5(),["SharedCodec1720"]:c6(),["SharedCodec1727"]:c7(),["SharedCodec1728"]:c8(),["SharedCodec1729"]:c9(),["SharedCodec1730"]:c10(),["SharedCodec1731"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoicePaymentDueRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
