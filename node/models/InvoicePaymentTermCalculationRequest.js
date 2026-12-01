import { d9608 as c0 } from '../descriptors/data/442.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8600 as c1, d8601 as c2, d8602 as c3, d8603 as c4, d8604 as c5, d8605 as c6, d8606 as c7, d8607 as c8, d8608 as c9, d8609 as c10, d8610 as c11 } from '../descriptors/data/386.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9608 as d9608 } from '../descriptors/data/442.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9608;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoicePaymentTermCalculationRequest"]:c0(),["SharedCodec1732"]:c1(),["SharedCodec1733"]:c2(),["SharedCodec1734"]:c3(),["SharedCodec1735"]:c4(),["SharedCodec1736"]:c5(),["SharedCodec1737"]:c6(),["SharedCodec1738"]:c7(),["SharedCodec1739"]:c8(),["SharedCodec1740"]:c9(),["SharedCodec1741"]:c10(),["SharedCodec1742"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoicePaymentTermCalculationRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
