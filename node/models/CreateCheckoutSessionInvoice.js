import { d8926 as c0, d8924 as c9, d8925 as c10 } from '../descriptors/data/400.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d275 as c1 } from '../descriptors/data/12.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8753 as c2, d8754 as c3, d8755 as c4, d8756 as c5, d8757 as c6, d8758 as c7, d8765 as c8, d8766 as c11, d8767 as c12, d8768 as c13, d8769 as c14, d8770 as c15 } from '../descriptors/data/390.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8771 as c16, d8772 as c17 } from '../descriptors/data/391.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d275 as d275 } from '../descriptors/data/12.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d275;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutRedirectsRequest"]:c0(),["CreateCheckoutSessionInvoice"]:c1(),["SharedCodec398"]:c2(),["SharedCodec399"]:c3(),["SharedCodec400"]:c4(),["SharedCodec401"]:c5(),["SharedCodec402"]:c6(),["SharedCodec403"]:c7(),["SharedCodec404"]:c8(),["SharedCodec405"]:c9(),["SharedCodec406"]:c10(),["SharedCodec407"]:c11(),["SharedCodec408"]:c12(),["SharedCodec409"]:c13(),["SharedCodec410"]:c14(),["SharedCodec411"]:c15(),["SharedCodec412"]:c16(),["SharedCodec413"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCheckoutSessionInvoice(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
