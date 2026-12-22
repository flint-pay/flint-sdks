import { d8796 as c0, d8794 as c3, d8795 as c4, d8793 as c6 } from '../descriptors/data/392.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9120 as c1, d9121 as c2 } from '../descriptors/data/411.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8674 as c5 } from '../descriptors/data/385.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9643 as c7, d9644 as c8, d9645 as c9, d9646 as c10, d9647 as c11, d9648 as c12 } from '../descriptors/data/441.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9649 as c13, d9650 as c14, d9651 as c15, d9652 as c16 } from '../descriptors/data/442.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8349 as c17 } from '../descriptors/data/354.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8349 as d8349 } from '../descriptors/data/354.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8349;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["SharedCodec1874"]:c1(),["SharedCodec1875"]:c2(),["SharedCodec2"]:c3(),["SharedCodec3"]:c4(),["SharedCodec3358"]:c5(),["SharedCodec3361"]:c6(),["SharedCodec3377"]:c7(),["SharedCodec3378"]:c8(),["SharedCodec3379"]:c9(),["SharedCodec3380"]:c10(),["SharedCodec3381"]:c11(),["SharedCodec3382"]:c12(),["SharedCodec3383"]:c13(),["SharedCodec3384"]:c14(),["SharedCodec3385"]:c15(),["SharedCodec3386"]:c16(),["UpdateFulfillmentRequest"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateFulfillmentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
