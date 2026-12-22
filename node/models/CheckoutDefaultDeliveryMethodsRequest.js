import { d11699 as c0 } from '../descriptors/data/563.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11775 as c1, d11776 as c2, d11777 as c3 } from '../descriptors/data/566.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11699 as d11699 } from '../descriptors/data/563.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11699;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutDefaultDeliveryMethodsRequest"]:c0(),["SharedCodec267"]:c1(),["SharedCodec268"]:c2(),["SharedCodec269"]:c3()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCheckoutDefaultDeliveryMethodsRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
