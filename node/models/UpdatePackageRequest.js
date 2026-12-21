import { d8689 as c0 } from '../descriptors/data/386.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8808 as c1 } from '../descriptors/data/393.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10945 as c2, d10946 as c3, d10947 as c4, d10948 as c5 } from '../descriptors/data/517.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8393 as c6 } from '../descriptors/data/357.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8393 as d8393 } from '../descriptors/data/357.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8393;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3363"]:c0(),["SharedCodec3366"]:c1(),["SharedCodec3437"]:c2(),["SharedCodec3438"]:c3(),["SharedCodec3439"]:c4(),["SharedCodec3440"]:c5(),["UpdatePackageRequest"]:c6()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdatePackageRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
