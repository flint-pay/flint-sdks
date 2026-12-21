import { d422 as c0 } from '../descriptors/data/25.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11457 as c1, d11458 as c6, d11459 as c7, d11460 as c8 } from '../descriptors/data/550.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11470 as c2, d11473 as c3, d11474 as c4, d11475 as c5 } from '../descriptors/data/551.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9896 as c9 } from '../descriptors/data/456.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d422 as d422 } from '../descriptors/data/25.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d422;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnInspectionRequest"]:c0(),["ReturnInspectionLineItemRequest"]:c1(),["ReturnSourceSystemRequest"]:c2(),["SharedCodec2959"]:c3(),["SharedCodec2960"]:c4(),["SharedCodec2961"]:c5(),["SharedCodec2978"]:c6(),["SharedCodec2979"]:c7(),["SharedCodec2980"]:c8(),["SharedCodec513"]:c9()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnInspectionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
