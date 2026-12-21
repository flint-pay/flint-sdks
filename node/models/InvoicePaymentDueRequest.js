import { d10040 as c0 } from '../descriptors/data/463.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9024 as c1, d9025 as c2, d9027 as c3, d9029 as c4 } from '../descriptors/data/406.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10055 as c5, d10056 as c6, d10057 as c7, d10058 as c8, d10059 as c9, d10060 as c10, d10061 as c11 } from '../descriptors/data/464.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10040 as d10040 } from '../descriptors/data/463.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10040;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoicePaymentDueRequest"]:c0(),["SharedCodec1772"]:c1(),["SharedCodec1773"]:c2(),["SharedCodec1775"]:c3(),["SharedCodec1777"]:c4(),["SharedCodec1780"]:c5(),["SharedCodec1781"]:c6(),["SharedCodec1788"]:c7(),["SharedCodec1789"]:c8(),["SharedCodec1790"]:c9(),["SharedCodec1791"]:c10(),["SharedCodec1792"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoicePaymentDueRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
