import { d11540 as c0, d11541 as c2, d11542 as c3, d11543 as c4, d11544 as c5, d11545 as c6, d11546 as c7 } from '../descriptors/data/554.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11556 as c1 } from '../descriptors/data/555.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11540 as d11540 } from '../descriptors/data/554.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11540;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ReturnReceiptLineItemRequest"]:c0(),["ReturnUnverifiedItem"]:c1(),["SharedCodec3034"]:c2(),["SharedCodec3035"]:c3(),["SharedCodec3036"]:c4(),["SharedCodec3041"]:c5(),["SharedCodec3042"]:c6(),["SharedCodec3043"]:c7()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnReceiptLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
