import { d9645 as c0, d9646 as c1 } from '../descriptors/data/444.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d1191 as c2 } from '../descriptors/data/60.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8185 as c3 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8654 as c4, d8655 as c5, d8656 as c6, d8657 as c7, d8658 as c8, d8659 as c9, d8660 as c10 } from '../descriptors/data/389.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9665 as c11, d9666 as c12, d9667 as c13, d9668 as c14, d9669 as c15, d9672 as c16, d9673 as c17, d9675 as c18, d9677 as c19, d9678 as c20 } from '../descriptors/data/445.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d1191 as d1191 } from '../descriptors/data/60.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1191;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoiceScheduleAmountSpecificationRequest"]:c0(),["InvoiceScheduleDueWrite"]:c1(),["InvoiceScheduleEntryWriteInstallment"]:c2(),["MoneyValue"]:c3(),["SharedCodec1766"]:c4(),["SharedCodec1767"]:c5(),["SharedCodec1768"]:c6(),["SharedCodec1769"]:c7(),["SharedCodec1770"]:c8(),["SharedCodec1771"]:c9(),["SharedCodec1772"]:c10(),["SharedCodec1787"]:c11(),["SharedCodec1788"]:c12(),["SharedCodec1789"]:c13(),["SharedCodec1790"]:c14(),["SharedCodec1791"]:c15(),["SharedCodec1798"]:c16(),["SharedCodec1799"]:c17(),["SharedCodec1801"]:c18(),["SharedCodec1803"]:c19(),["SharedCodec1804"]:c20()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoiceScheduleEntryWriteInstallment(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
