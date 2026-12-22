import { d9124 as c0, d9128 as c1, d9120 as c3, d9121 as c4, d9126 as c16 } from '../descriptors/data/411.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9088 as c2 } from '../descriptors/data/409.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8794 as c5, d8795 as c7 } from '../descriptors/data/392.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9089 as c6, d9090 as c13, d9091 as c14, d9092 as c15 } from '../descriptors/data/410.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8675 as c8, d8676 as c9, d8674 as c10 } from '../descriptors/data/385.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9138 as c11, d9139 as c12 } from '../descriptors/data/412.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8340 as c17 } from '../descriptors/data/353.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8340 as d8340 } from '../descriptors/data/353.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8340;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerOnAccountRequest"]:c0(),["DocumentTaxIDRequest"]:c1(),["MarketingConsentRequest"]:c2(),["SharedCodec1874"]:c3(),["SharedCodec1875"]:c4(),["SharedCodec2"]:c5(),["SharedCodec2034"]:c6(),["SharedCodec3"]:c7(),["SharedCodec3356"]:c8(),["SharedCodec3357"]:c9(),["SharedCodec3358"]:c10(),["SharedCodec3363"]:c11(),["SharedCodec3364"]:c12(),["SharedCodec3365"]:c13(),["SharedCodec3366"]:c14(),["SharedCodec3367"]:c15(),["SharedCodec798"]:c16(),["UpdateCustomerRequest"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateCustomerRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
