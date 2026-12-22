import { d420 as c0 } from '../descriptors/data/25.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11433 as c1, d11446 as c2, d11449 as c3, d11450 as c4, d11451 as c5, d11434 as c6, d11435 as c7, d11436 as c8 } from '../descriptors/data/548.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9874 as c9 } from '../descriptors/data/455.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d420 as d420 } from '../descriptors/data/25.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d420;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnInspectionRequest"]:c0(),["ReturnInspectionLineItemRequest"]:c1(),["ReturnSourceSystemRequest"]:c2(),["SharedCodec2955"]:c3(),["SharedCodec2956"]:c4(),["SharedCodec2957"]:c5(),["SharedCodec2974"]:c6(),["SharedCodec2975"]:c7(),["SharedCodec2976"]:c8(),["SharedCodec511"]:c9()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnInspectionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
