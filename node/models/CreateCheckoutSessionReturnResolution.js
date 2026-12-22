import { d8910 as c0, d8908 as c9, d8909 as c10 } from '../descriptors/data/399.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d280 as c1 } from '../descriptors/data/13.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8738 as c2, d8739 as c3, d8740 as c4, d8741 as c5, d8742 as c6, d8743 as c7, d8744 as c8, d8751 as c11, d8752 as c12, d8753 as c13 } from '../descriptors/data/389.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8756 as c14, d8757 as c15 } from '../descriptors/data/390.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8768 as c16, d8769 as c17 } from '../descriptors/data/391.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d280 as d280 } from '../descriptors/data/13.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d280;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutRedirectsRequest"]:c0(),["CreateCheckoutSessionReturnResolution"]:c1(),["SharedCodec395"]:c2(),["SharedCodec396"]:c3(),["SharedCodec397"]:c4(),["SharedCodec398"]:c5(),["SharedCodec399"]:c6(),["SharedCodec400"]:c7(),["SharedCodec401"]:c8(),["SharedCodec402"]:c9(),["SharedCodec403"]:c10(),["SharedCodec404"]:c11(),["SharedCodec405"]:c12(),["SharedCodec406"]:c13(),["SharedCodec409"]:c14(),["SharedCodec410"]:c15(),["SharedCodec421"]:c16(),["SharedCodec422"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCheckoutSessionReturnResolution(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
