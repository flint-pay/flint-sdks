import { d9626 as c0, d9627 as c17, d9628 as c18 } from '../descriptors/data/443.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8185 as c1 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8611 as c2, d8612 as c3, d8613 as c4, d8614 as c5, d8615 as c6, d8616 as c7, d8617 as c8, d8618 as c9, d8619 as c10, d8620 as c11, d8621 as c12 } from '../descriptors/data/386.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8622 as c13, d8623 as c14, d8624 as c15, d8625 as c16 } from '../descriptors/data/387.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8016 as c19 } from '../descriptors/data/340.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8016 as d8016 } from '../descriptors/data/340.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8016;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoicePaymentTermCalculationRequest"]:c0(),["MoneyValue"]:c1(),["SharedCodec122"]:c2(),["SharedCodec123"]:c3(),["SharedCodec124"]:c4(),["SharedCodec125"]:c5(),["SharedCodec1735"]:c6(),["SharedCodec1736"]:c7(),["SharedCodec1737"]:c8(),["SharedCodec1738"]:c9(),["SharedCodec1739"]:c10(),["SharedCodec1740"]:c11(),["SharedCodec1741"]:c12(),["SharedCodec1742"]:c13(),["SharedCodec1743"]:c14(),["SharedCodec1744"]:c15(),["SharedCodec1745"]:c16(),["SharedCodec3228"]:c17(),["SharedCodec3229"]:c18(),["UpdateInvoicePaymentTermRequest"]:c19()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateInvoicePaymentTermRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
