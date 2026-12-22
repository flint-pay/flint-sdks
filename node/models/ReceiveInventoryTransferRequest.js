import { d9955 as c0, d9973 as c6, d9974 as c7 } from '../descriptors/data/459.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9875 as c1, d9871 as c3, d9872 as c4, d9873 as c5, d9876 as c12, d9877 as c13, d9878 as c14, d9874 as c15 } from '../descriptors/data/455.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d1867 as c2 } from '../descriptors/data/93.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9975 as c8, d9976 as c9, d9977 as c10, d9978 as c11 } from '../descriptors/data/460.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d1867 as d1867 } from '../descriptors/data/93.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1867;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InventoryProvenanceRequest"]:c0(),["InventorySourceSystemRequest"]:c1(),["ReceiveInventoryTransferRequest"]:c2(),["SharedCodec1547"]:c3(),["SharedCodec1548"]:c4(),["SharedCodec1549"]:c5(),["SharedCodec2803"]:c6(),["SharedCodec2804"]:c7(),["SharedCodec2805"]:c8(),["SharedCodec2806"]:c9(),["SharedCodec2807"]:c10(),["SharedCodec2808"]:c11(),["SharedCodec508"]:c12(),["SharedCodec509"]:c13(),["SharedCodec510"]:c14(),["SharedCodec511"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReceiveInventoryTransferRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
