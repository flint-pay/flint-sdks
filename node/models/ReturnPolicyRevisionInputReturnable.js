import { d8537 as c0 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d1985 as c1 } from '../descriptors/data/100.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11458 as c2, d11460 as c3, d11462 as c4, d11464 as c5 } from '../descriptors/data/549.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11469 as c6, d11470 as c7, d11471 as c8, d11472 as c9, d11473 as c10, d11474 as c11, d11475 as c12, d11478 as c13, d11479 as c14, d11480 as c15, d11481 as c16 } from '../descriptors/data/550.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d1985 as d1985 } from '../descriptors/data/100.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1985;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["ReturnPolicyRevisionInputReturnable"]:c1(),["ReturnPolicyScopeRequest"]:c2(),["ReturnRestockingFeePolicyRequest"]:c3(),["ReturnShippingPolicyRequest"]:c4(),["ReturnWindowRequest"]:c5(),["SharedCodec3016"]:c6(),["SharedCodec3017"]:c7(),["SharedCodec3018"]:c8(),["SharedCodec3019"]:c9(),["SharedCodec3020"]:c10(),["SharedCodec3021"]:c11(),["SharedCodec3022"]:c12(),["SharedCodec3025"]:c13(),["SharedCodec3026"]:c14(),["SharedCodec3027"]:c15(),["SharedCodec3028"]:c16()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnPolicyRevisionInputReturnable(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
