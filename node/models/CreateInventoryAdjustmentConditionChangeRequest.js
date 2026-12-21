import { d337 as c0 } from '../descriptors/data/17.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9867 as c1 } from '../descriptors/data/454.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9897 as c2, d9893 as c3, d9894 as c4, d9895 as c5, d9898 as c11, d9899 as c12, d9900 as c13, d9896 as c14 } from '../descriptors/data/456.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9872 as c6, d9873 as c7, d9874 as c8, d9875 as c9, d9876 as c10 } from '../descriptors/data/455.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d337 as d337 } from '../descriptors/data/17.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d337;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateInventoryAdjustmentConditionChangeRequest"]:c0(),["InventoryAdjustmentConditionChangeLineRequest"]:c1(),["InventorySourceSystemRequest"]:c2(),["SharedCodec1555"]:c3(),["SharedCodec1556"]:c4(),["SharedCodec1557"]:c5(),["SharedCodec1558"]:c6(),["SharedCodec1559"]:c7(),["SharedCodec1560"]:c8(),["SharedCodec1561"]:c9(),["SharedCodec1562"]:c10(),["SharedCodec510"]:c11(),["SharedCodec511"]:c12(),["SharedCodec512"]:c13(),["SharedCodec513"]:c14()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateInventoryAdjustmentConditionChangeRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
