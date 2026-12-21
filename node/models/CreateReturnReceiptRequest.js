import { d434 as c0 } from '../descriptors/data/25.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11565 as c1, d11566 as c7, d11567 as c8, d11568 as c9, d11569 as c10, d11570 as c11, d11571 as c12 } from '../descriptors/data/557.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11470 as c2, d11473 as c4, d11474 as c5, d11475 as c6 } from '../descriptors/data/551.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11581 as c3 } from '../descriptors/data/558.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9896 as c13 } from '../descriptors/data/456.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d434 as d434 } from '../descriptors/data/25.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d434;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnReceiptRequest"]:c0(),["ReturnReceiptLineItemRequest"]:c1(),["ReturnSourceSystemRequest"]:c2(),["ReturnUnverifiedItem"]:c3(),["SharedCodec2959"]:c4(),["SharedCodec2960"]:c5(),["SharedCodec2961"]:c6(),["SharedCodec3038"]:c7(),["SharedCodec3039"]:c8(),["SharedCodec3040"]:c9(),["SharedCodec3045"]:c10(),["SharedCodec3046"]:c11(),["SharedCodec3047"]:c12(),["SharedCodec513"]:c13()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnReceiptRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
