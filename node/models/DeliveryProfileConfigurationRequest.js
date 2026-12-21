import { d9416 as c0, d9419 as c1 } from '../descriptors/data/427.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9423 as c2, d9424 as c3, d9425 as c4, d9426 as c5, d9427 as c6, d9428 as c7, d9429 as c8, d9430 as c9, d9431 as c10, d9432 as c11, d9433 as c12, d9434 as c13, d9435 as c14, d9436 as c15 } from '../descriptors/data/428.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9416 as d9416 } from '../descriptors/data/427.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9416;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryProfileConfigurationRequest"]:c0(),["DeliveryProfileOriginPolicyRequest"]:c1(),["SharedCodec1097"]:c2(),["SharedCodec1098"]:c3(),["SharedCodec1099"]:c4(),["SharedCodec1100"]:c5(),["SharedCodec1101"]:c6(),["SharedCodec1102"]:c7(),["SharedCodec1103"]:c8(),["SharedCodec1110"]:c9(),["SharedCodec1111"]:c10(),["SharedCodec1114"]:c11(),["SharedCodec1115"]:c12(),["SharedCodec1117"]:c13(),["SharedCodec1118"]:c14(),["SharedCodec1119"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryProfileConfigurationRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
