import { d9999 as c0, d10000 as c17, d10001 as c18 } from '../descriptors/data/460.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c1 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8980 as c2, d8981 as c3, d8982 as c4, d8983 as c5, d8984 as c6, d8985 as c7, d8986 as c8, d8987 as c9, d8988 as c10, d8989 as c11, d8990 as c12 } from '../descriptors/data/403.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8991 as c13, d8992 as c14, d8993 as c15, d8994 as c16 } from '../descriptors/data/404.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8357 as c19 } from '../descriptors/data/355.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8357 as d8357 } from '../descriptors/data/355.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8357;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoicePaymentTermCalculationRequest"]:c0(),["MoneyValue"]:c1(),["SharedCodec143"]:c2(),["SharedCodec144"]:c3(),["SharedCodec145"]:c4(),["SharedCodec146"]:c5(),["SharedCodec1794"]:c6(),["SharedCodec1795"]:c7(),["SharedCodec1796"]:c8(),["SharedCodec1797"]:c9(),["SharedCodec1798"]:c10(),["SharedCodec1799"]:c11(),["SharedCodec1800"]:c12(),["SharedCodec1801"]:c13(),["SharedCodec1802"]:c14(),["SharedCodec1803"]:c15(),["SharedCodec1804"]:c16(),["SharedCodec3389"]:c17(),["SharedCodec3390"]:c18(),["UpdateInvoicePaymentTermRequest"]:c19()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateInvoicePaymentTermRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
