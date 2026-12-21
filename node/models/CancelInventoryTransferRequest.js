import { d159 as c0 } from '../descriptors/data/8.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9977 as c1, d9993 as c6, d9994 as c7 } from '../descriptors/data/460.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9897 as c2, d9893 as c3, d9894 as c4, d9895 as c5, d9898 as c8, d9899 as c9, d9900 as c10, d9896 as c11 } from '../descriptors/data/456.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d159 as d159 } from '../descriptors/data/8.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d159;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CancelInventoryTransferRequest"]:c0(),["InventoryProvenanceRequest"]:c1(),["InventorySourceSystemRequest"]:c2(),["SharedCodec1550"]:c3(),["SharedCodec1551"]:c4(),["SharedCodec1552"]:c5(),["SharedCodec240"]:c6(),["SharedCodec241"]:c7(),["SharedCodec510"]:c8(),["SharedCodec511"]:c9(),["SharedCodec512"]:c10(),["SharedCodec513"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCancelInventoryTransferRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
