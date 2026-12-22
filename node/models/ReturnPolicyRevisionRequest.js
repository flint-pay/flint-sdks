import { d8537 as c0 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11456 as c1, d11458 as c2, d11460 as c3, d11462 as c4, d11464 as c5 } from '../descriptors/data/549.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11467 as c6, d11468 as c7, d11469 as c8, d11470 as c9, d11471 as c10, d11472 as c11, d11473 as c12, d11474 as c13, d11475 as c14, d11476 as c15, d11477 as c16, d11478 as c17, d11479 as c18, d11480 as c19, d11481 as c20 } from '../descriptors/data/550.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11456 as d11456 } from '../descriptors/data/549.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11456;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["ReturnPolicyRevisionRequest"]:c1(),["ReturnPolicyScopeRequest"]:c2(),["ReturnRestockingFeePolicyRequest"]:c3(),["ReturnShippingPolicyRequest"]:c4(),["ReturnWindowRequest"]:c5(),["SharedCodec3014"]:c6(),["SharedCodec3015"]:c7(),["SharedCodec3016"]:c8(),["SharedCodec3017"]:c9(),["SharedCodec3018"]:c10(),["SharedCodec3019"]:c11(),["SharedCodec3020"]:c12(),["SharedCodec3021"]:c13(),["SharedCodec3022"]:c14(),["SharedCodec3023"]:c15(),["SharedCodec3024"]:c16(),["SharedCodec3025"]:c17(),["SharedCodec3026"]:c18(),["SharedCodec3027"]:c19(),["SharedCodec3028"]:c20()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnPolicyRevisionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
