import { d8690 as c0, d8691 as c1, d8689 as c2 } from '../descriptors/data/386.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8352 as c3 } from '../descriptors/data/353.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8352 as d8352 } from '../descriptors/data/353.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8352;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3361"]:c0(),["SharedCodec3362"]:c1(),["SharedCodec3363"]:c2(),["UpdateCategoryRequest"]:c3()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateCategoryRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
