import { d336 as c0 } from '../descriptors/data/17.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9847 as c1 } from '../descriptors/data/452.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9873 as c2, d9869 as c3, d9870 as c4, d9871 as c5, d9874 as c6, d9875 as c7, d9876 as c8, d9872 as c9 } from '../descriptors/data/454.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9857 as c10, d9858 as c11, d9859 as c12 } from '../descriptors/data/453.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d336 as d336 } from '../descriptors/data/17.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d336;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateInventoryAdjustmentCorrectionRequest"]:c0(),["InventoryAdjustmentSetLineRequest"]:c1(),["InventorySourceSystemRequest"]:c2(),["SharedCodec1549"]:c3(),["SharedCodec1550"]:c4(),["SharedCodec1551"]:c5(),["SharedCodec510"]:c6(),["SharedCodec511"]:c7(),["SharedCodec512"]:c8(),["SharedCodec513"]:c9(),["SharedCodec514"]:c10(),["SharedCodec515"]:c11(),["SharedCodec516"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateInventoryAdjustmentCorrectionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
