import { d325 as c0 } from '../descriptors/data/17.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9624 as c1 } from '../descriptors/data/442.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9626 as c2 } from '../descriptors/data/443.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8185 as c3 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8611 as c4, d8612 as c5, d8613 as c6, d8614 as c7, d8615 as c8, d8616 as c9, d8617 as c10, d8618 as c11, d8619 as c12, d8620 as c13, d8621 as c14 } from '../descriptors/data/386.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8622 as c15, d8623 as c16, d8624 as c17, d8625 as c18 } from '../descriptors/data/387.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d325 as d325 } from '../descriptors/data/17.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d325;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateInvoicePaymentTermRequest"]:c0(),["InvoiceLateFeePolicyRequest"]:c1(),["InvoicePaymentTermCalculationRequest"]:c2(),["MoneyValue"]:c3(),["SharedCodec122"]:c4(),["SharedCodec123"]:c5(),["SharedCodec124"]:c6(),["SharedCodec125"]:c7(),["SharedCodec1735"]:c8(),["SharedCodec1736"]:c9(),["SharedCodec1737"]:c10(),["SharedCodec1738"]:c11(),["SharedCodec1739"]:c12(),["SharedCodec1740"]:c13(),["SharedCodec1741"]:c14(),["SharedCodec1742"]:c15(),["SharedCodec1743"]:c16(),["SharedCodec1744"]:c17(),["SharedCodec1745"]:c18()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateInvoicePaymentTermRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
