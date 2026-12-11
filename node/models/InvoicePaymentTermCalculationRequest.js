import { d9957 as c0 } from '../descriptors/data/459.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8936 as c1, d8937 as c2, d8938 as c3, d8939 as c4, d8940 as c5, d8941 as c6 } from '../descriptors/data/401.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8942 as c7, d8943 as c8, d8944 as c9, d8945 as c10, d8946 as c11 } from '../descriptors/data/402.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9957 as d9957 } from '../descriptors/data/459.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9957;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoicePaymentTermCalculationRequest"]:c0(),["SharedCodec1765"]:c1(),["SharedCodec1766"]:c2(),["SharedCodec1767"]:c3(),["SharedCodec1768"]:c4(),["SharedCodec1769"]:c5(),["SharedCodec1770"]:c6(),["SharedCodec1771"]:c7(),["SharedCodec1772"]:c8(),["SharedCodec1773"]:c9(),["SharedCodec1774"]:c10(),["SharedCodec1775"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoicePaymentTermCalculationRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
