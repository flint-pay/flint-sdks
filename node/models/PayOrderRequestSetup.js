import { d9373 as c0, d9374 as c12 } from '../descriptors/data/425.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c1 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d1591 as c2 } from '../descriptors/data/79.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10506 as c3 } from '../descriptors/data/491.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10828 as c4, d10829 as c5, d10830 as c6, d10831 as c7, d10832 as c8, d10848 as c9 } from '../descriptors/data/510.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10849 as c10, d10850 as c11 } from '../descriptors/data/511.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d1591 as d1591 } from '../descriptors/data/79.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1591;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryAddressRequest"]:c0(),["MoneyValue"]:c1(),["PayOrderRequestSetup"]:c2(),["PaymentSourceCredentialStripePaymentMethod"]:c3(),["SharedCodec2550"]:c4(),["SharedCodec2551"]:c5(),["SharedCodec2552"]:c6(),["SharedCodec2553"]:c7(),["SharedCodec2554"]:c8(),["SharedCodec2570"]:c9(),["SharedCodec2571"]:c10(),["SharedCodec2572"]:c11(),["SharedCodec861"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePayOrderRequestSetup(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
