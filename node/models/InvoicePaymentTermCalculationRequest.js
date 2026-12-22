import { d10001 as c0 } from '../descriptors/data/461.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8984 as c1, d8985 as c2, d8986 as c3, d8987 as c4, d8988 as c5, d8989 as c6, d8990 as c7 } from '../descriptors/data/403.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8991 as c8, d8992 as c9, d8993 as c10, d8994 as c11 } from '../descriptors/data/404.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10001 as d10001 } from '../descriptors/data/461.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10001;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoicePaymentTermCalculationRequest"]:c0(),["SharedCodec1792"]:c1(),["SharedCodec1793"]:c2(),["SharedCodec1794"]:c3(),["SharedCodec1795"]:c4(),["SharedCodec1796"]:c5(),["SharedCodec1797"]:c6(),["SharedCodec1798"]:c7(),["SharedCodec1799"]:c8(),["SharedCodec1800"]:c9(),["SharedCodec1801"]:c10(),["SharedCodec1802"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoicePaymentTermCalculationRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
