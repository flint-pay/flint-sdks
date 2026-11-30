import { d9627 as c0, d9628 as c1 } from '../descriptors/data/443.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d1190 as c2 } from '../descriptors/data/60.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8171 as c3 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8639 as c4, d8640 as c5, d8641 as c6, d8642 as c7, d8643 as c8, d8644 as c9, d8645 as c10 } from '../descriptors/data/388.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9647 as c11, d9648 as c12, d9649 as c13, d9650 as c14, d9651 as c15, d9654 as c16, d9655 as c17, d9657 as c18, d9659 as c19, d9660 as c20 } from '../descriptors/data/444.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d1190 as d1190 } from '../descriptors/data/60.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1190;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoiceScheduleAmountSpecificationRequest"]:c0(),["InvoiceScheduleDueWrite"]:c1(),["InvoiceScheduleEntryWriteInstallment"]:c2(),["MoneyValue"]:c3(),["SharedCodec1763"]:c4(),["SharedCodec1764"]:c5(),["SharedCodec1765"]:c6(),["SharedCodec1766"]:c7(),["SharedCodec1767"]:c8(),["SharedCodec1768"]:c9(),["SharedCodec1769"]:c10(),["SharedCodec1784"]:c11(),["SharedCodec1785"]:c12(),["SharedCodec1786"]:c13(),["SharedCodec1787"]:c14(),["SharedCodec1788"]:c15(),["SharedCodec1795"]:c16(),["SharedCodec1796"]:c17(),["SharedCodec1798"]:c18(),["SharedCodec1800"]:c19(),["SharedCodec1801"]:c20()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoiceScheduleEntryWriteInstallment(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
