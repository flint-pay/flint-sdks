import { d9461 as c0 } from '../descriptors/data/434.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9466 as c1, d9467 as c2, d9468 as c3, d9469 as c4, d9470 as c5 } from '../descriptors/data/435.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9461 as d9461 } from '../descriptors/data/434.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9461;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InventoryAdjustmentConditionChangeLineRequest"]:c0(),["SharedCodec1491"]:c1(),["SharedCodec1492"]:c2(),["SharedCodec1493"]:c3(),["SharedCodec1494"]:c4(),["SharedCodec1495"]:c5()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInventoryAdjustmentConditionChangeLineRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
