import { d10023 as c0, d10024 as c17, d10025 as c18 } from '../descriptors/data/462.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8554 as c1 } from '../descriptors/data/376.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8998 as c2, d8999 as c3, d9000 as c4, d9001 as c5, d9002 as c6, d9003 as c7, d9004 as c8, d9005 as c9, d9006 as c10, d9007 as c11, d9008 as c12 } from '../descriptors/data/404.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9009 as c13, d9010 as c14, d9011 as c15, d9012 as c16 } from '../descriptors/data/405.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8376 as c19 } from '../descriptors/data/355.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8376 as d8376 } from '../descriptors/data/355.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8376;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoicePaymentTermCalculationRequest"]:c0(),["MoneyValue"]:c1(),["SharedCodec145"]:c2(),["SharedCodec146"]:c3(),["SharedCodec147"]:c4(),["SharedCodec148"]:c5(),["SharedCodec1795"]:c6(),["SharedCodec1796"]:c7(),["SharedCodec1797"]:c8(),["SharedCodec1798"]:c9(),["SharedCodec1799"]:c10(),["SharedCodec1800"]:c11(),["SharedCodec1801"]:c12(),["SharedCodec1802"]:c13(),["SharedCodec1803"]:c14(),["SharedCodec1804"]:c15(),["SharedCodec1805"]:c16(),["SharedCodec3391"]:c17(),["SharedCodec3392"]:c18(),["UpdateInvoicePaymentTermRequest"]:c19()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateInvoicePaymentTermRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
