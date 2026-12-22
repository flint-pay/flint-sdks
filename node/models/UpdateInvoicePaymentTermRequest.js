import { d10001 as c0, d10002 as c17, d10003 as c18 } from '../descriptors/data/461.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c1 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8980 as c2, d8981 as c3, d8982 as c4, d8983 as c5, d8984 as c6, d8985 as c7, d8986 as c8, d8987 as c9, d8988 as c10, d8989 as c11, d8990 as c12 } from '../descriptors/data/403.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8991 as c13, d8992 as c14, d8993 as c15, d8994 as c16 } from '../descriptors/data/404.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8357 as c19 } from '../descriptors/data/355.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8357 as d8357 } from '../descriptors/data/355.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8357;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoicePaymentTermCalculationRequest"]:c0(),["MoneyValue"]:c1(),["SharedCodec142"]:c2(),["SharedCodec143"]:c3(),["SharedCodec144"]:c4(),["SharedCodec145"]:c5(),["SharedCodec1792"]:c6(),["SharedCodec1793"]:c7(),["SharedCodec1794"]:c8(),["SharedCodec1795"]:c9(),["SharedCodec1796"]:c10(),["SharedCodec1797"]:c11(),["SharedCodec1798"]:c12(),["SharedCodec1799"]:c13(),["SharedCodec1800"]:c14(),["SharedCodec1801"]:c15(),["SharedCodec1802"]:c16(),["SharedCodec3390"]:c17(),["SharedCodec3391"]:c18(),["UpdateInvoicePaymentTermRequest"]:c19()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateInvoicePaymentTermRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
