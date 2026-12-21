import { d8811 as c0, d8809 as c11, d8810 as c12 } from '../descriptors/data/393.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9138 as c1, d9139 as c5, d9143 as c6, d9135 as c9, d9136 as c10, d9140 as c13, d9141 as c14, d9142 as c15 } from '../descriptors/data/412.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d291 as c2 } from '../descriptors/data/14.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9811 as c3, d9813 as c4, d9818 as c7 } from '../descriptors/data/451.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8688 as c8 } from '../descriptors/data/386.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d291 as d291 } from '../descriptors/data/14.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d291;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateCustomerAddressRequest"]:c1(),["CreateCustomerImportEntriesRequest"]:c2(),["CreateCustomerRequest"]:c3(),["CustomerImportEntryRequest"]:c4(),["CustomerOnAccountRequest"]:c5(),["DocumentTaxIDRequest"]:c6(),["ImportEntryRejection"]:c7(),["MetadataRequest"]:c8(),["SharedCodec1882"]:c9(),["SharedCodec1883"]:c10(),["SharedCodec2"]:c11(),["SharedCodec3"]:c12(),["SharedCodec428"]:c13(),["SharedCodec800"]:c14(),["TaxIdentityPatch"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCustomerImportEntriesRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
