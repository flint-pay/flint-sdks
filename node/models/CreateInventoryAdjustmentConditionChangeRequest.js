import { d335 as c0 } from '../descriptors/data/17.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9843 as c1 } from '../descriptors/data/452.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9873 as c2, d9869 as c3, d9870 as c4, d9871 as c5, d9874 as c11, d9875 as c12, d9876 as c13, d9872 as c14 } from '../descriptors/data/454.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9848 as c6, d9849 as c7, d9850 as c8, d9851 as c9, d9852 as c10 } from '../descriptors/data/453.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d335 as d335 } from '../descriptors/data/17.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d335;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateInventoryAdjustmentConditionChangeRequest"]:c0(),["InventoryAdjustmentConditionChangeLineRequest"]:c1(),["InventorySourceSystemRequest"]:c2(),["SharedCodec1549"]:c3(),["SharedCodec1550"]:c4(),["SharedCodec1551"]:c5(),["SharedCodec1552"]:c6(),["SharedCodec1553"]:c7(),["SharedCodec1554"]:c8(),["SharedCodec1555"]:c9(),["SharedCodec1556"]:c10(),["SharedCodec510"]:c11(),["SharedCodec511"]:c12(),["SharedCodec512"]:c13(),["SharedCodec513"]:c14()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateInventoryAdjustmentConditionChangeRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
