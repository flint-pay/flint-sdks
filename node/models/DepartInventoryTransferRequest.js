import { d788 as c0 } from '../descriptors/data/44.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9955 as c1, d9962 as c3, d9963 as c4 } from '../descriptors/data/459.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9875 as c2, d9871 as c5, d9872 as c6, d9873 as c7, d9876 as c8, d9877 as c9, d9878 as c10, d9874 as c11 } from '../descriptors/data/455.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d788 as d788 } from '../descriptors/data/44.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d788;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DepartInventoryTransferRequest"]:c0(),["InventoryProvenanceRequest"]:c1(),["InventorySourceSystemRequest"]:c2(),["SharedCodec1226"]:c3(),["SharedCodec1227"]:c4(),["SharedCodec1547"]:c5(),["SharedCodec1548"]:c6(),["SharedCodec1549"]:c7(),["SharedCodec508"]:c8(),["SharedCodec509"]:c9(),["SharedCodec510"]:c10(),["SharedCodec511"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDepartInventoryTransferRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
