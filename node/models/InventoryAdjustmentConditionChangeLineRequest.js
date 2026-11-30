import { d9452 as c0 } from '../descriptors/data/434.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9457 as c1, d9458 as c2, d9459 as c3, d9460 as c4, d9461 as c5 } from '../descriptors/data/435.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9452 as d9452 } from '../descriptors/data/434.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9452;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InventoryAdjustmentConditionChangeLineRequest"]:c0(),["SharedCodec1491"]:c1(),["SharedCodec1492"]:c2(),["SharedCodec1493"]:c3(),["SharedCodec1494"]:c4(),["SharedCodec1495"]:c5()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInventoryAdjustmentConditionChangeLineRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
