import { d8537 as c0 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8923 as c1 } from '../descriptors/data/400.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11087 as c2 } from '../descriptors/data/524.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11104 as c3, d11109 as c4, d11110 as c5 } from '../descriptors/data/526.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11113 as c6, d11114 as c7, d11115 as c8, d11116 as c9, d11117 as c10 } from '../descriptors/data/527.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11122 as c11, d11123 as c12, d11124 as c13, d11125 as c14 } from '../descriptors/data/528.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8906 as c15 } from '../descriptors/data/399.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11087 as d11087 } from '../descriptors/data/524.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11087;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["OrderLineItemTaxRequest"]:c1(),["PaymentLinkLineItemRequest"]:c2(),["SharedCodec2419"]:c3(),["SharedCodec2424"]:c4(),["SharedCodec2425"]:c5(),["SharedCodec2444"]:c6(),["SharedCodec2445"]:c7(),["SharedCodec2446"]:c8(),["SharedCodec2447"]:c9(),["SharedCodec2448"]:c10(),["SharedCodec2455"]:c11(),["SharedCodec2456"]:c12(),["SharedCodec2457"]:c13(),["SharedCodec2458"]:c14(),["SharedCodec246"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePaymentLinkLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
