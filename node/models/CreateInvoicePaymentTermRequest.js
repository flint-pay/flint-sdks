import { d347 as c0 } from '../descriptors/data/18.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9999 as c1 } from '../descriptors/data/460.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10001 as c2 } from '../descriptors/data/461.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c3 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8980 as c4, d8981 as c5, d8982 as c6, d8983 as c7, d8984 as c8, d8985 as c9, d8986 as c10, d8987 as c11, d8988 as c12, d8989 as c13, d8990 as c14 } from '../descriptors/data/403.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8991 as c15, d8992 as c16, d8993 as c17, d8994 as c18 } from '../descriptors/data/404.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d347 as d347 } from '../descriptors/data/18.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d347;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateInvoicePaymentTermRequest"]:c0(),["InvoiceLateFeePolicyRequest"]:c1(),["InvoicePaymentTermCalculationRequest"]:c2(),["MoneyValue"]:c3(),["SharedCodec142"]:c4(),["SharedCodec143"]:c5(),["SharedCodec144"]:c6(),["SharedCodec145"]:c7(),["SharedCodec1792"]:c8(),["SharedCodec1793"]:c9(),["SharedCodec1794"]:c10(),["SharedCodec1795"]:c11(),["SharedCodec1796"]:c12(),["SharedCodec1797"]:c13(),["SharedCodec1798"]:c14(),["SharedCodec1799"]:c15(),["SharedCodec1800"]:c16(),["SharedCodec1801"]:c17(),["SharedCodec1802"]:c18()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateInvoicePaymentTermRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
