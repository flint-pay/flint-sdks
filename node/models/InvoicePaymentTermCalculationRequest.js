import { d9626 as c0 } from '../descriptors/data/443.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8615 as c1, d8616 as c2, d8617 as c3, d8618 as c4, d8619 as c5, d8620 as c6, d8621 as c7 } from '../descriptors/data/386.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8622 as c8, d8623 as c9, d8624 as c10, d8625 as c11 } from '../descriptors/data/387.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9626 as d9626 } from '../descriptors/data/443.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9626;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoicePaymentTermCalculationRequest"]:c0(),["SharedCodec1735"]:c1(),["SharedCodec1736"]:c2(),["SharedCodec1737"]:c3(),["SharedCodec1738"]:c4(),["SharedCodec1739"]:c5(),["SharedCodec1740"]:c6(),["SharedCodec1741"]:c7(),["SharedCodec1742"]:c8(),["SharedCodec1743"]:c9(),["SharedCodec1744"]:c10(),["SharedCodec1745"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoicePaymentTermCalculationRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
