import { d9636 as c0, d9637 as c1, d9638 as c2 } from '../descriptors/data/443.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c3 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8648 as c4, d8649 as c5, d8650 as c6, d8651 as c7, d8652 as c8, d8653 as c9, d8654 as c10 } from '../descriptors/data/388.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9656 as c11, d9657 as c12, d9658 as c13, d9659 as c14, d9660 as c15, d9661 as c16, d9662 as c17, d9663 as c18, d9664 as c19, d9665 as c20, d9666 as c21, d9667 as c22, d9668 as c23, d9669 as c24, d9670 as c25, d9671 as c26, d9672 as c27, d9673 as c28 } from '../descriptors/data/444.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9638 as d9638 } from '../descriptors/data/443.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9638;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoiceScheduleAmountSpecificationRequest"]:c0(),["InvoiceScheduleDueWrite"]:c1(),["InvoiceScheduleEntryWrite"]:c2(),["MoneyValue"]:c3(),["SharedCodec1763"]:c4(),["SharedCodec1764"]:c5(),["SharedCodec1765"]:c6(),["SharedCodec1766"]:c7(),["SharedCodec1767"]:c8(),["SharedCodec1768"]:c9(),["SharedCodec1769"]:c10(),["SharedCodec1784"]:c11(),["SharedCodec1785"]:c12(),["SharedCodec1786"]:c13(),["SharedCodec1787"]:c14(),["SharedCodec1788"]:c15(),["SharedCodec1793"]:c16(),["SharedCodec1794"]:c17(),["SharedCodec1795"]:c18(),["SharedCodec1796"]:c19(),["SharedCodec1797"]:c20(),["SharedCodec1798"]:c21(),["SharedCodec1799"]:c22(),["SharedCodec1800"]:c23(),["SharedCodec1801"]:c24(),["SharedCodec1802"]:c25(),["SharedCodec1803"]:c26(),["SharedCodec1804"]:c27(),["SharedCodec1805"]:c28()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoiceScheduleEntryWrite(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
