import { d9645 as c0 } from '../descriptors/data/444.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8185 as c1 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8654 as c2, d8655 as c3, d8656 as c4, d8657 as c5, d8658 as c6, d8659 as c7, d8660 as c8 } from '../descriptors/data/389.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9645 as d9645 } from '../descriptors/data/444.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9645;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoiceScheduleAmountSpecificationRequest"]:c0(),["MoneyValue"]:c1(),["SharedCodec1766"]:c2(),["SharedCodec1767"]:c3(),["SharedCodec1768"]:c4(),["SharedCodec1769"]:c5(),["SharedCodec1770"]:c6(),["SharedCodec1771"]:c7(),["SharedCodec1772"]:c8()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoiceScheduleAmountSpecificationRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
