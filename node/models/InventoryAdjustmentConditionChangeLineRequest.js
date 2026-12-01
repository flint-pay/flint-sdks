import { d9470 as c0 } from '../descriptors/data/435.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9475 as c1, d9476 as c2, d9477 as c3, d9478 as c4, d9479 as c5 } from '../descriptors/data/436.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9470 as d9470 } from '../descriptors/data/435.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9470;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InventoryAdjustmentConditionChangeLineRequest"]:c0(),["SharedCodec1494"]:c1(),["SharedCodec1495"]:c2(),["SharedCodec1496"]:c3(),["SharedCodec1497"]:c4(),["SharedCodec1498"]:c5()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInventoryAdjustmentConditionChangeLineRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
