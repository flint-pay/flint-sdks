import { d317 as c0 } from '../descriptors/data/16.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9452 as c1, d9454 as c2, d9456 as c3 } from '../descriptors/data/434.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9482 as c4, d9478 as c5, d9479 as c6, d9480 as c7, d9483 as c13, d9484 as c14, d9485 as c15, d9481 as c16 } from '../descriptors/data/436.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9457 as c8, d9458 as c9, d9459 as c10, d9460 as c11, d9461 as c12, d9466 as c17, d9467 as c18, d9468 as c19, d9469 as c20, d9470 as c21, d9471 as c22, d9472 as c23 } from '../descriptors/data/435.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d317 as d317 } from '../descriptors/data/16.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d317;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateInventoryAdjustmentRequest"]:c0(),["InventoryAdjustmentConditionChangeLineRequest"]:c1(),["InventoryAdjustmentQuantityLineRequest"]:c2(),["InventoryAdjustmentSetLineRequest"]:c3(),["InventorySourceSystemRequest"]:c4(),["SharedCodec1488"]:c5(),["SharedCodec1489"]:c6(),["SharedCodec1490"]:c7(),["SharedCodec1491"]:c8(),["SharedCodec1492"]:c9(),["SharedCodec1493"]:c10(),["SharedCodec1494"]:c11(),["SharedCodec1495"]:c12(),["SharedCodec460"]:c13(),["SharedCodec461"]:c14(),["SharedCodec462"]:c15(),["SharedCodec463"]:c16(),["SharedCodec464"]:c17(),["SharedCodec465"]:c18(),["SharedCodec466"]:c19(),["SharedCodec467"]:c20(),["SharedCodec468"]:c21(),["SharedCodec469"]:c22(),["SharedCodec470"]:c23()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateInventoryAdjustmentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
