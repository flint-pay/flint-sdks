import { d313 as c0 } from '../descriptors/data/16.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9470 as c1 } from '../descriptors/data/435.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9500 as c2, d9496 as c3, d9497 as c4, d9498 as c5, d9501 as c11, d9502 as c12, d9503 as c13, d9499 as c14 } from '../descriptors/data/437.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9475 as c6, d9476 as c7, d9477 as c8, d9478 as c9, d9479 as c10 } from '../descriptors/data/436.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d313 as d313 } from '../descriptors/data/16.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d313;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateInventoryAdjustmentConditionChangeRequest"]:c0(),["InventoryAdjustmentConditionChangeLineRequest"]:c1(),["InventorySourceSystemRequest"]:c2(),["SharedCodec1491"]:c3(),["SharedCodec1492"]:c4(),["SharedCodec1493"]:c5(),["SharedCodec1494"]:c6(),["SharedCodec1495"]:c7(),["SharedCodec1496"]:c8(),["SharedCodec1497"]:c9(),["SharedCodec1498"]:c10(),["SharedCodec461"]:c11(),["SharedCodec462"]:c12(),["SharedCodec463"]:c13(),["SharedCodec464"]:c14()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateInventoryAdjustmentConditionChangeRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
