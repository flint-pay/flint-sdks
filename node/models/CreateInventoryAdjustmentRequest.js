import { d341 as c0 } from '../descriptors/data/17.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9866 as c1, d9868 as c2, d9870 as c3 } from '../descriptors/data/454.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9896 as c4, d9892 as c5, d9893 as c6, d9894 as c7, d9897 as c13, d9898 as c14, d9899 as c15, d9895 as c16 } from '../descriptors/data/456.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9871 as c8, d9872 as c9, d9873 as c10, d9874 as c11, d9875 as c12, d9880 as c17, d9881 as c18, d9882 as c19, d9883 as c20, d9884 as c21, d9885 as c22, d9886 as c23 } from '../descriptors/data/455.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d341 as d341 } from '../descriptors/data/17.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d341;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateInventoryAdjustmentRequest"]:c0(),["InventoryAdjustmentConditionChangeLineRequest"]:c1(),["InventoryAdjustmentQuantityLineRequest"]:c2(),["InventoryAdjustmentSetLineRequest"]:c3(),["InventorySourceSystemRequest"]:c4(),["SharedCodec1550"]:c5(),["SharedCodec1551"]:c6(),["SharedCodec1552"]:c7(),["SharedCodec1553"]:c8(),["SharedCodec1554"]:c9(),["SharedCodec1555"]:c10(),["SharedCodec1556"]:c11(),["SharedCodec1557"]:c12(),["SharedCodec510"]:c13(),["SharedCodec511"]:c14(),["SharedCodec512"]:c15(),["SharedCodec513"]:c16(),["SharedCodec514"]:c17(),["SharedCodec515"]:c18(),["SharedCodec516"]:c19(),["SharedCodec517"]:c20(),["SharedCodec518"]:c21(),["SharedCodec519"]:c22(),["SharedCodec520"]:c23()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateInventoryAdjustmentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
