import { d11724 as c0, d11725 as c1, d11726 as c2 } from '../descriptors/data/566.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d236 as c3 } from '../descriptors/data/10.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d11800 as c4, d11801 as c5, d11802 as c6 } from '../descriptors/data/569.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d236 as d236 } from '../descriptors/data/10.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d236;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutDefaultDeliveryMethodsRequest"]:c0(),["CheckoutRecoveryEmailSettingsRequest"]:c1(),["CheckoutSavedPaymentDetailsSettingsRequest"]:c2(),["CheckoutSettingsRequest"]:c3(),["SharedCodec269"]:c4(),["SharedCodec270"]:c5(),["SharedCodec271"]:c6()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCheckoutSettingsRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
