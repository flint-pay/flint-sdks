import { d9977 as c0 } from '../descriptors/data/460.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9897 as c1, d9893 as c3, d9894 as c4, d9895 as c5, d9898 as c8, d9899 as c9, d9900 as c10, d9896 as c11 } from '../descriptors/data/456.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d1979 as c2 } from '../descriptors/data/98.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d10003 as c6, d10004 as c7 } from '../descriptors/data/461.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d1979 as d1979 } from '../descriptors/data/98.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1979;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InventoryProvenanceRequest"]:c0(),["InventorySourceSystemRequest"]:c1(),["ReturnInventoryTransferToOriginRequest"]:c2(),["SharedCodec1550"]:c3(),["SharedCodec1551"]:c4(),["SharedCodec1552"]:c5(),["SharedCodec2979"]:c6(),["SharedCodec2980"]:c7(),["SharedCodec510"]:c8(),["SharedCodec511"]:c9(),["SharedCodec512"]:c10(),["SharedCodec513"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnInventoryTransferToOriginRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
