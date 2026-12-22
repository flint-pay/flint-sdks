import { d338 as c0 } from '../descriptors/data/17.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9847 as c1 } from '../descriptors/data/453.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9875 as c2, d9871 as c3, d9872 as c4, d9873 as c5, d9876 as c6, d9877 as c7, d9878 as c8, d9874 as c9 } from '../descriptors/data/455.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d338 as d338 } from '../descriptors/data/17.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d338;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateInventoryAdjustmentQuantityRequest"]:c0(),["InventoryAdjustmentQuantityLineRequest"]:c1(),["InventorySourceSystemRequest"]:c2(),["SharedCodec1547"]:c3(),["SharedCodec1548"]:c4(),["SharedCodec1549"]:c5(),["SharedCodec508"]:c6(),["SharedCodec509"]:c7(),["SharedCodec510"]:c8(),["SharedCodec511"]:c9()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateInventoryAdjustmentQuantityRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
