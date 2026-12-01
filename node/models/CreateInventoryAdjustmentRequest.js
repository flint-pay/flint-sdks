import { d317 as c0 } from '../descriptors/data/16.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9470 as c1, d9472 as c2, d9474 as c3 } from '../descriptors/data/435.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9500 as c4, d9496 as c5, d9497 as c6, d9498 as c7, d9501 as c13, d9502 as c14, d9503 as c15, d9499 as c16 } from '../descriptors/data/437.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9475 as c8, d9476 as c9, d9477 as c10, d9478 as c11, d9479 as c12, d9484 as c17, d9485 as c18, d9486 as c19, d9487 as c20, d9488 as c21, d9489 as c22, d9490 as c23 } from '../descriptors/data/436.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d317 as d317 } from '../descriptors/data/16.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d317;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateInventoryAdjustmentRequest"]:c0(),["InventoryAdjustmentConditionChangeLineRequest"]:c1(),["InventoryAdjustmentQuantityLineRequest"]:c2(),["InventoryAdjustmentSetLineRequest"]:c3(),["InventorySourceSystemRequest"]:c4(),["SharedCodec1491"]:c5(),["SharedCodec1492"]:c6(),["SharedCodec1493"]:c7(),["SharedCodec1494"]:c8(),["SharedCodec1495"]:c9(),["SharedCodec1496"]:c10(),["SharedCodec1497"]:c11(),["SharedCodec1498"]:c12(),["SharedCodec461"]:c13(),["SharedCodec462"]:c14(),["SharedCodec463"]:c15(),["SharedCodec464"]:c16(),["SharedCodec465"]:c17(),["SharedCodec466"]:c18(),["SharedCodec467"]:c19(),["SharedCodec468"]:c20(),["SharedCodec469"]:c21(),["SharedCodec470"]:c22(),["SharedCodec471"]:c23()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateInventoryAdjustmentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
