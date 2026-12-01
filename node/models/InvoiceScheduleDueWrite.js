import { d9628 as c0 } from '../descriptors/data/443.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9647 as c1, d9648 as c2, d9649 as c3, d9650 as c4, d9651 as c5 } from '../descriptors/data/444.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9628 as d9628 } from '../descriptors/data/443.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9628;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoiceScheduleDueWrite"]:c0(),["SharedCodec1784"]:c1(),["SharedCodec1785"]:c2(),["SharedCodec1786"]:c3(),["SharedCodec1787"]:c4(),["SharedCodec1788"]:c5()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoiceScheduleDueWrite(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
