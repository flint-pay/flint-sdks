import { d422 as c0 } from '../descriptors/data/25.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8673 as c1 } from '../descriptors/data/385.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c2 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11456 as c3, d11458 as c4, d11460 as c5, d11462 as c6, d11464 as c7 } from '../descriptors/data/549.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11467 as c8, d11468 as c9, d11469 as c10, d11470 as c11, d11471 as c12, d11472 as c13, d11473 as c14, d11474 as c15, d11475 as c16, d11476 as c17, d11477 as c18, d11478 as c19, d11479 as c20, d11480 as c21, d11481 as c22 } from '../descriptors/data/550.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d422 as d422 } from '../descriptors/data/25.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d422;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnPolicyRequest"]:c0(),["MetadataRequest"]:c1(),["MoneyValue"]:c2(),["ReturnPolicyRevisionRequest"]:c3(),["ReturnPolicyScopeRequest"]:c4(),["ReturnRestockingFeePolicyRequest"]:c5(),["ReturnShippingPolicyRequest"]:c6(),["ReturnWindowRequest"]:c7(),["SharedCodec3014"]:c8(),["SharedCodec3015"]:c9(),["SharedCodec3016"]:c10(),["SharedCodec3017"]:c11(),["SharedCodec3018"]:c12(),["SharedCodec3019"]:c13(),["SharedCodec3020"]:c14(),["SharedCodec3021"]:c15(),["SharedCodec3022"]:c16(),["SharedCodec3023"]:c17(),["SharedCodec3024"]:c18(),["SharedCodec3025"]:c19(),["SharedCodec3026"]:c20(),["SharedCodec3027"]:c21(),["SharedCodec3028"]:c22()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnPolicyRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
