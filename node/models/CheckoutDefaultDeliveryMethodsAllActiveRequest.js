import { d202 as c0 } from '../descriptors/data/9.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11801 as c1 } from '../descriptors/data/569.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d202 as d202 } from '../descriptors/data/9.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d202;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutDefaultDeliveryMethodsAllActiveRequest"]:c0(),["SharedCodec270"]:c1()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCheckoutDefaultDeliveryMethodsAllActiveRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
