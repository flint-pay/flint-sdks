import { d325 as c0 } from '../descriptors/data/17.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9606 as c1 } from '../descriptors/data/441.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9608 as c2 } from '../descriptors/data/442.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8171 as c3 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8596 as c4, d8597 as c5, d8598 as c6, d8599 as c7, d8600 as c8, d8601 as c9, d8602 as c10, d8603 as c11, d8604 as c12, d8605 as c13, d8606 as c14, d8607 as c15, d8608 as c16, d8609 as c17, d8610 as c18 } from '../descriptors/data/386.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d325 as d325 } from '../descriptors/data/17.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d325;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateInvoicePaymentTermRequest"]:c0(),["InvoiceLateFeePolicyRequest"]:c1(),["InvoicePaymentTermCalculationRequest"]:c2(),["MoneyValue"]:c3(),["SharedCodec122"]:c4(),["SharedCodec123"]:c5(),["SharedCodec124"]:c6(),["SharedCodec125"]:c7(),["SharedCodec1732"]:c8(),["SharedCodec1733"]:c9(),["SharedCodec1734"]:c10(),["SharedCodec1735"]:c11(),["SharedCodec1736"]:c12(),["SharedCodec1737"]:c13(),["SharedCodec1738"]:c14(),["SharedCodec1739"]:c15(),["SharedCodec1740"]:c16(),["SharedCodec1741"]:c17(),["SharedCodec1742"]:c18()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateInvoicePaymentTermRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
