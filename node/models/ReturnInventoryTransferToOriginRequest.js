import { d9955 as c0 } from '../descriptors/data/459.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9875 as c1, d9871 as c3, d9872 as c4, d9873 as c5, d9876 as c8, d9877 as c9, d9878 as c10, d9874 as c11 } from '../descriptors/data/455.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d1976 as c2 } from '../descriptors/data/98.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9981 as c6, d9982 as c7 } from '../descriptors/data/460.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d1976 as d1976 } from '../descriptors/data/98.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1976;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InventoryProvenanceRequest"]:c0(),["InventorySourceSystemRequest"]:c1(),["ReturnInventoryTransferToOriginRequest"]:c2(),["SharedCodec1547"]:c3(),["SharedCodec1548"]:c4(),["SharedCodec1549"]:c5(),["SharedCodec2979"]:c6(),["SharedCodec2980"]:c7(),["SharedCodec508"]:c8(),["SharedCodec509"]:c9(),["SharedCodec510"]:c10(),["SharedCodec511"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnInventoryTransferToOriginRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
