import { d337 as c0 } from '../descriptors/data/17.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9866 as c1 } from '../descriptors/data/454.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9896 as c2, d9892 as c3, d9893 as c4, d9894 as c5, d9897 as c11, d9898 as c12, d9899 as c13, d9895 as c14 } from '../descriptors/data/456.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9871 as c6, d9872 as c7, d9873 as c8, d9874 as c9, d9875 as c10 } from '../descriptors/data/455.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d337 as d337 } from '../descriptors/data/17.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d337;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateInventoryAdjustmentConditionChangeRequest"]:c0(),["InventoryAdjustmentConditionChangeLineRequest"]:c1(),["InventorySourceSystemRequest"]:c2(),["SharedCodec1550"]:c3(),["SharedCodec1551"]:c4(),["SharedCodec1552"]:c5(),["SharedCodec1553"]:c6(),["SharedCodec1554"]:c7(),["SharedCodec1555"]:c8(),["SharedCodec1556"]:c9(),["SharedCodec1557"]:c10(),["SharedCodec510"]:c11(),["SharedCodec511"]:c12(),["SharedCodec512"]:c13(),["SharedCodec513"]:c14()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateInventoryAdjustmentConditionChangeRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
