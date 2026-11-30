import { d9608 as c0, d9609 as c17, d9610 as c18 } from '../descriptors/data/442.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8171 as c1 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8596 as c2, d8597 as c3, d8598 as c4, d8599 as c5, d8600 as c6, d8601 as c7, d8602 as c8, d8603 as c9, d8604 as c10, d8605 as c11, d8606 as c12, d8607 as c13, d8608 as c14, d8609 as c15, d8610 as c16 } from '../descriptors/data/386.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8002 as c19 } from '../descriptors/data/340.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8002 as d8002 } from '../descriptors/data/340.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8002;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoicePaymentTermCalculationRequest"]:c0(),["MoneyValue"]:c1(),["SharedCodec122"]:c2(),["SharedCodec123"]:c3(),["SharedCodec124"]:c4(),["SharedCodec125"]:c5(),["SharedCodec1732"]:c6(),["SharedCodec1733"]:c7(),["SharedCodec1734"]:c8(),["SharedCodec1735"]:c9(),["SharedCodec1736"]:c10(),["SharedCodec1737"]:c11(),["SharedCodec1738"]:c12(),["SharedCodec1739"]:c13(),["SharedCodec1740"]:c14(),["SharedCodec1741"]:c15(),["SharedCodec1742"]:c16(),["SharedCodec3226"]:c17(),["SharedCodec3227"]:c18(),["UpdateInvoicePaymentTermRequest"]:c19()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateInvoicePaymentTermRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
