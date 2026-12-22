import { d10019 as c0 } from '../descriptors/data/462.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9008 as c1, d9009 as c2, d9011 as c3, d9013 as c4 } from '../descriptors/data/405.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10034 as c5, d10035 as c6, d10036 as c7, d10037 as c8, d10038 as c9, d10039 as c10, d10040 as c11 } from '../descriptors/data/463.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10019 as d10019 } from '../descriptors/data/462.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10019;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InvoicePaymentDueRequest"]:c0(),["SharedCodec1769"]:c1(),["SharedCodec1770"]:c2(),["SharedCodec1772"]:c3(),["SharedCodec1774"]:c4(),["SharedCodec1777"]:c5(),["SharedCodec1778"]:c6(),["SharedCodec1785"]:c7(),["SharedCodec1786"]:c8(),["SharedCodec1787"]:c9(),["SharedCodec1788"]:c10(),["SharedCodec1789"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInvoicePaymentDueRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
