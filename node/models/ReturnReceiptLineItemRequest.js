import { d11565 as c0, d11566 as c2, d11567 as c3, d11568 as c4, d11569 as c5, d11570 as c6, d11571 as c7 } from '../descriptors/data/557.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11581 as c1 } from '../descriptors/data/558.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11565 as d11565 } from '../descriptors/data/557.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11565;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ReturnReceiptLineItemRequest"]:c0(),["ReturnUnverifiedItem"]:c1(),["SharedCodec3038"]:c2(),["SharedCodec3039"]:c3(),["SharedCodec3040"]:c4(),["SharedCodec3045"]:c5(),["SharedCodec3046"]:c6(),["SharedCodec3047"]:c7()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnReceiptLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
