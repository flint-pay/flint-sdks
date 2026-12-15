import { d332 as c0 } from '../descriptors/data/17.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9838 as c1 } from '../descriptors/data/453.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9866 as c2, d9862 as c3, d9863 as c4, d9864 as c5, d9867 as c6, d9868 as c7, d9869 as c8, d9865 as c9 } from '../descriptors/data/455.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d332 as d332 } from '../descriptors/data/17.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d332;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateInventoryAdjustmentQuantityRequest"]:c0(),["InventoryAdjustmentQuantityLineRequest"]:c1(),["InventorySourceSystemRequest"]:c2(),["SharedCodec1532"]:c3(),["SharedCodec1533"]:c4(),["SharedCodec1534"]:c5(),["SharedCodec492"]:c6(),["SharedCodec493"]:c7(),["SharedCodec494"]:c8(),["SharedCodec495"]:c9()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateInventoryAdjustmentQuantityRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
