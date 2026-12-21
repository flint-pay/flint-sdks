import { d9954 as c0 } from '../descriptors/data/459.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9954 as d9954 } from '../descriptors/data/459.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9954;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InventoryReservationOwnerRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInventoryReservationOwnerRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
