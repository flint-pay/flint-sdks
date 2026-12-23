import { d339 as c0 } from '../descriptors/data/17.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9843 as c1, d9845 as c2, d9847 as c3 } from '../descriptors/data/452.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9873 as c4, d9869 as c5, d9870 as c6, d9871 as c7, d9874 as c13, d9875 as c14, d9876 as c15, d9872 as c16 } from '../descriptors/data/454.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9848 as c8, d9849 as c9, d9850 as c10, d9851 as c11, d9852 as c12, d9857 as c17, d9858 as c18, d9859 as c19, d9860 as c20, d9861 as c21, d9862 as c22, d9863 as c23 } from '../descriptors/data/453.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d339 as d339 } from '../descriptors/data/17.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d339;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateInventoryAdjustmentRequest"]:c0(),["InventoryAdjustmentConditionChangeLineRequest"]:c1(),["InventoryAdjustmentQuantityLineRequest"]:c2(),["InventoryAdjustmentSetLineRequest"]:c3(),["InventorySourceSystemRequest"]:c4(),["SharedCodec1549"]:c5(),["SharedCodec1550"]:c6(),["SharedCodec1551"]:c7(),["SharedCodec1552"]:c8(),["SharedCodec1553"]:c9(),["SharedCodec1554"]:c10(),["SharedCodec1555"]:c11(),["SharedCodec1556"]:c12(),["SharedCodec510"]:c13(),["SharedCodec511"]:c14(),["SharedCodec512"]:c15(),["SharedCodec513"]:c16(),["SharedCodec514"]:c17(),["SharedCodec515"]:c18(),["SharedCodec516"]:c19(),["SharedCodec517"]:c20(),["SharedCodec518"]:c21(),["SharedCodec519"]:c22(),["SharedCodec520"]:c23()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateInventoryAdjustmentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
