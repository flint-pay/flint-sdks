import { d262 as c0 } from '../descriptors/data/12.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9977 as c1 } from '../descriptors/data/460.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9897 as c2, d9893 as c3, d9894 as c4, d9895 as c5, d9898 as c8, d9899 as c9, d9900 as c10, d9896 as c11 } from '../descriptors/data/456.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9968 as c6, d9969 as c7 } from '../descriptors/data/459.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d262 as d262 } from '../descriptors/data/12.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d262;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ConsumeInventoryReservationRequest"]:c0(),["InventoryProvenanceRequest"]:c1(),["InventorySourceSystemRequest"]:c2(),["SharedCodec1555"]:c3(),["SharedCodec1556"]:c4(),["SharedCodec1557"]:c5(),["SharedCodec384"]:c6(),["SharedCodec385"]:c7(),["SharedCodec510"]:c8(),["SharedCodec511"]:c9(),["SharedCodec512"]:c10(),["SharedCodec513"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeConsumeInventoryReservationRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
