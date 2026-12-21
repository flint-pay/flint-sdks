import { d8811 as c0, d8809 as c8, d8810 as c9 } from '../descriptors/data/393.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9138 as c1, d9139 as c3, d9143 as c4, d9135 as c6, d9136 as c7, d9140 as c10, d9141 as c11, d9142 as c12 } from '../descriptors/data/412.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9811 as c2 } from '../descriptors/data/451.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8688 as c5 } from '../descriptors/data/386.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9811 as d9811 } from '../descriptors/data/451.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9811;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateCustomerAddressRequest"]:c1(),["CreateCustomerRequest"]:c2(),["CustomerOnAccountRequest"]:c3(),["DocumentTaxIDRequest"]:c4(),["MetadataRequest"]:c5(),["SharedCodec1882"]:c6(),["SharedCodec1883"]:c7(),["SharedCodec2"]:c8(),["SharedCodec3"]:c9(),["SharedCodec428"]:c10(),["SharedCodec800"]:c11(),["TaxIdentityPatch"]:c12()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCustomerRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
