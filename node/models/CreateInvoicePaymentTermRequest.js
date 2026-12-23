import { d347 as c0 } from '../descriptors/data/18.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9997 as c1 } from '../descriptors/data/459.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9999 as c2 } from '../descriptors/data/460.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c3 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8980 as c4, d8981 as c5, d8982 as c6, d8983 as c7, d8984 as c8, d8985 as c9, d8986 as c10, d8987 as c11, d8988 as c12, d8989 as c13, d8990 as c14 } from '../descriptors/data/403.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8991 as c15, d8992 as c16, d8993 as c17, d8994 as c18 } from '../descriptors/data/404.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d347 as d347 } from '../descriptors/data/18.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d347;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateInvoicePaymentTermRequest"]:c0(),["InvoiceLateFeePolicyRequest"]:c1(),["InvoicePaymentTermCalculationRequest"]:c2(),["MoneyValue"]:c3(),["SharedCodec143"]:c4(),["SharedCodec144"]:c5(),["SharedCodec145"]:c6(),["SharedCodec146"]:c7(),["SharedCodec1794"]:c8(),["SharedCodec1795"]:c9(),["SharedCodec1796"]:c10(),["SharedCodec1797"]:c11(),["SharedCodec1798"]:c12(),["SharedCodec1799"]:c13(),["SharedCodec1800"]:c14(),["SharedCodec1801"]:c15(),["SharedCodec1802"]:c16(),["SharedCodec1803"]:c17(),["SharedCodec1804"]:c18()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateInvoicePaymentTermRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
