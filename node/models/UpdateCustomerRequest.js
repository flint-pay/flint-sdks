import { d9139 as c0, d9143 as c1, d9135 as c3, d9136 as c4, d9141 as c16 } from '../descriptors/data/412.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9103 as c2 } from '../descriptors/data/410.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8809 as c5, d8810 as c7 } from '../descriptors/data/393.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9104 as c6, d9105 as c13, d9106 as c14, d9107 as c15 } from '../descriptors/data/411.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8690 as c8, d8691 as c9, d8689 as c10 } from '../descriptors/data/386.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9153 as c11, d9154 as c12 } from '../descriptors/data/413.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8357 as c17 } from '../descriptors/data/354.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8357 as d8357 } from '../descriptors/data/354.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8357;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerOnAccountRequest"]:c0(),["DocumentTaxIDRequest"]:c1(),["MarketingConsentRequest"]:c2(),["SharedCodec1882"]:c3(),["SharedCodec1883"]:c4(),["SharedCodec2"]:c5(),["SharedCodec2043"]:c6(),["SharedCodec3"]:c7(),["SharedCodec3361"]:c8(),["SharedCodec3362"]:c9(),["SharedCodec3363"]:c10(),["SharedCodec3368"]:c11(),["SharedCodec3369"]:c12(),["SharedCodec3370"]:c13(),["SharedCodec3371"]:c14(),["SharedCodec3372"]:c15(),["SharedCodec800"]:c16(),["UpdateCustomerRequest"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateCustomerRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
