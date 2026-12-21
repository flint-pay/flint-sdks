import { d341 as c0 } from '../descriptors/data/17.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9867 as c1, d9869 as c2, d9871 as c3 } from '../descriptors/data/454.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9897 as c4, d9893 as c5, d9894 as c6, d9895 as c7, d9898 as c13, d9899 as c14, d9900 as c15, d9896 as c16 } from '../descriptors/data/456.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9872 as c8, d9873 as c9, d9874 as c10, d9875 as c11, d9876 as c12, d9881 as c17, d9882 as c18, d9883 as c19, d9884 as c20, d9885 as c21, d9886 as c22, d9887 as c23 } from '../descriptors/data/455.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d341 as d341 } from '../descriptors/data/17.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d341;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateInventoryAdjustmentRequest"]:c0(),["InventoryAdjustmentConditionChangeLineRequest"]:c1(),["InventoryAdjustmentQuantityLineRequest"]:c2(),["InventoryAdjustmentSetLineRequest"]:c3(),["InventorySourceSystemRequest"]:c4(),["SharedCodec1555"]:c5(),["SharedCodec1556"]:c6(),["SharedCodec1557"]:c7(),["SharedCodec1558"]:c8(),["SharedCodec1559"]:c9(),["SharedCodec1560"]:c10(),["SharedCodec1561"]:c11(),["SharedCodec1562"]:c12(),["SharedCodec510"]:c13(),["SharedCodec511"]:c14(),["SharedCodec512"]:c15(),["SharedCodec513"]:c16(),["SharedCodec514"]:c17(),["SharedCodec515"]:c18(),["SharedCodec516"]:c19(),["SharedCodec517"]:c20(),["SharedCodec518"]:c21(),["SharedCodec519"]:c22(),["SharedCodec520"]:c23()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateInventoryAdjustmentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
