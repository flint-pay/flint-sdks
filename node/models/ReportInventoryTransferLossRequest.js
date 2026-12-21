import { d9977 as c0 } from '../descriptors/data/460.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9897 as c1, d9893 as c3, d9894 as c4, d9895 as c5, d9898 as c8, d9899 as c9, d9900 as c10, d9896 as c11 } from '../descriptors/data/456.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d1917 as c2 } from '../descriptors/data/95.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10001 as c6, d10002 as c7 } from '../descriptors/data/461.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d1917 as d1917 } from '../descriptors/data/95.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1917;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InventoryProvenanceRequest"]:c0(),["InventorySourceSystemRequest"]:c1(),["ReportInventoryTransferLossRequest"]:c2(),["SharedCodec1555"]:c3(),["SharedCodec1556"]:c4(),["SharedCodec1557"]:c5(),["SharedCodec2881"]:c6(),["SharedCodec2882"]:c7(),["SharedCodec510"]:c8(),["SharedCodec511"]:c9(),["SharedCodec512"]:c10(),["SharedCodec513"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReportInventoryTransferLossRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
