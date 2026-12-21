import { d1480 as c0 } from '../descriptors/data/74.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9467 as c1 } from '../descriptors/data/430.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d1480 as d1480 } from '../descriptors/data/74.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1480;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["OrderHandoverInputPickup"]:c0(),["SharedCodec229"]:c1()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderHandoverInputPickup(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
