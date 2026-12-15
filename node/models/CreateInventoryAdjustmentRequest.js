import { d333 as c0 } from '../descriptors/data/17.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9836 as c1, d9838 as c2, d9840 as c3 } from '../descriptors/data/453.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9866 as c4, d9862 as c5, d9863 as c6, d9864 as c7, d9867 as c13, d9868 as c14, d9869 as c15, d9865 as c16 } from '../descriptors/data/455.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9841 as c8, d9842 as c9, d9843 as c10, d9844 as c11, d9845 as c12, d9850 as c17, d9851 as c18, d9852 as c19, d9853 as c20, d9854 as c21, d9855 as c22, d9856 as c23 } from '../descriptors/data/454.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d333 as d333 } from '../descriptors/data/17.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d333;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateInventoryAdjustmentRequest"]:c0(),["InventoryAdjustmentConditionChangeLineRequest"]:c1(),["InventoryAdjustmentQuantityLineRequest"]:c2(),["InventoryAdjustmentSetLineRequest"]:c3(),["InventorySourceSystemRequest"]:c4(),["SharedCodec1532"]:c5(),["SharedCodec1533"]:c6(),["SharedCodec1534"]:c7(),["SharedCodec1535"]:c8(),["SharedCodec1536"]:c9(),["SharedCodec1537"]:c10(),["SharedCodec1538"]:c11(),["SharedCodec1539"]:c12(),["SharedCodec492"]:c13(),["SharedCodec493"]:c14(),["SharedCodec494"]:c15(),["SharedCodec495"]:c16(),["SharedCodec496"]:c17(),["SharedCodec497"]:c18(),["SharedCodec498"]:c19(),["SharedCodec499"]:c20(),["SharedCodec500"]:c21(),["SharedCodec501"]:c22(),["SharedCodec502"]:c23()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateInventoryAdjustmentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
