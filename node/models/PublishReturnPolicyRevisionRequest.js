import { d8537 as c0 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d1846 as c1 } from '../descriptors/data/92.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11456 as c2, d11458 as c3, d11460 as c4, d11462 as c5, d11464 as c6 } from '../descriptors/data/549.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11467 as c7, d11468 as c8, d11469 as c9, d11470 as c10, d11471 as c11, d11472 as c12, d11473 as c13, d11474 as c14, d11475 as c15, d11476 as c16, d11477 as c17, d11478 as c18, d11479 as c19, d11480 as c20, d11481 as c21 } from '../descriptors/data/550.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d1846 as d1846 } from '../descriptors/data/92.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1846;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["PublishReturnPolicyRevisionRequest"]:c1(),["ReturnPolicyRevisionRequest"]:c2(),["ReturnPolicyScopeRequest"]:c3(),["ReturnRestockingFeePolicyRequest"]:c4(),["ReturnShippingPolicyRequest"]:c5(),["ReturnWindowRequest"]:c6(),["SharedCodec3014"]:c7(),["SharedCodec3015"]:c8(),["SharedCodec3016"]:c9(),["SharedCodec3017"]:c10(),["SharedCodec3018"]:c11(),["SharedCodec3019"]:c12(),["SharedCodec3020"]:c13(),["SharedCodec3021"]:c14(),["SharedCodec3022"]:c15(),["SharedCodec3023"]:c16(),["SharedCodec3024"]:c17(),["SharedCodec3025"]:c18(),["SharedCodec3026"]:c19(),["SharedCodec3027"]:c20(),["SharedCodec3028"]:c21()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePublishReturnPolicyRevisionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
