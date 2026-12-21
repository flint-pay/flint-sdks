import { d10023 as c0 } from '../descriptors/data/462.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9002 as c1, d9003 as c2, d9004 as c3, d9005 as c4, d9006 as c5, d9007 as c6, d9008 as c7 } from '../descriptors/data/404.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9009 as c8, d9010 as c9, d9011 as c10, d9012 as c11 } from '../descriptors/data/405.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10023 as d10023 } from '../descriptors/data/462.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10023;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoicePaymentTermCalculationRequest"]:c0(),["SharedCodec1795"]:c1(),["SharedCodec1796"]:c2(),["SharedCodec1797"]:c3(),["SharedCodec1798"]:c4(),["SharedCodec1799"]:c5(),["SharedCodec1800"]:c6(),["SharedCodec1801"]:c7(),["SharedCodec1802"]:c8(),["SharedCodec1803"]:c9(),["SharedCodec1804"]:c10(),["SharedCodec1805"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoicePaymentTermCalculationRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
