import { d9129 as c0 } from '../descriptors/data/411.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10104 as c1, d10112 as c2, d10113 as c3, d10114 as c4, d10115 as c5 } from '../descriptors/data/466.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10116 as c6, d10117 as c7, d10118 as c8 } from '../descriptors/data/467.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8952 as c9, d8953 as c10 } from '../descriptors/data/401.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8954 as c11, d8955 as c12 } from '../descriptors/data/402.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10104 as d10104 } from '../descriptors/data/466.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10104;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerTaxExemptionCoverageRequest"]:c0(),["OrderTaxExemptionRequest"]:c1(),["SharedCodec2247"]:c2(),["SharedCodec2248"]:c3(),["SharedCodec2249"]:c4(),["SharedCodec2250"]:c5(),["SharedCodec2254"]:c6(),["SharedCodec2255"]:c7(),["SharedCodec2256"]:c8(),["SharedCodec802"]:c9(),["SharedCodec803"]:c10(),["SharedCodec804"]:c11(),["SharedCodec805"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderTaxExemptionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
