import { d432 as c0 } from '../descriptors/data/25.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11540 as c1, d11541 as c7, d11542 as c8, d11543 as c9, d11544 as c10, d11545 as c11, d11546 as c12 } from '../descriptors/data/554.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11446 as c2, d11449 as c4, d11450 as c5, d11451 as c6 } from '../descriptors/data/548.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11556 as c3 } from '../descriptors/data/555.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9874 as c13 } from '../descriptors/data/455.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d432 as d432 } from '../descriptors/data/25.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d432;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnReceiptRequest"]:c0(),["ReturnReceiptLineItemRequest"]:c1(),["ReturnSourceSystemRequest"]:c2(),["ReturnUnverifiedItem"]:c3(),["SharedCodec2955"]:c4(),["SharedCodec2956"]:c5(),["SharedCodec2957"]:c6(),["SharedCodec3034"]:c7(),["SharedCodec3035"]:c8(),["SharedCodec3036"]:c9(),["SharedCodec3041"]:c10(),["SharedCodec3042"]:c11(),["SharedCodec3043"]:c12(),["SharedCodec511"]:c13()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnReceiptRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
