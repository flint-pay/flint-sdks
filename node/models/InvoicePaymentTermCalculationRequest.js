import { d9999 as c0 } from '../descriptors/data/460.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8984 as c1, d8985 as c2, d8986 as c3, d8987 as c4, d8988 as c5, d8989 as c6, d8990 as c7 } from '../descriptors/data/403.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8991 as c8, d8992 as c9, d8993 as c10, d8994 as c11 } from '../descriptors/data/404.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9999 as d9999 } from '../descriptors/data/460.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9999;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoicePaymentTermCalculationRequest"]:c0(),["SharedCodec1794"]:c1(),["SharedCodec1795"]:c2(),["SharedCodec1796"]:c3(),["SharedCodec1797"]:c4(),["SharedCodec1798"]:c5(),["SharedCodec1799"]:c6(),["SharedCodec1800"]:c7(),["SharedCodec1801"]:c8(),["SharedCodec1802"]:c9(),["SharedCodec1803"]:c10(),["SharedCodec1804"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoicePaymentTermCalculationRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
