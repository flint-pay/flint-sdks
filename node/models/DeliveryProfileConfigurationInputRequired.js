import { d697 as c0 } from '../descriptors/data/40.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9419 as c1 } from '../descriptors/data/427.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d9423 as c2, d9424 as c3, d9427 as c4, d9428 as c5, d9429 as c6, d9432 as c7, d9433 as c8, d9434 as c9, d9435 as c10, d9436 as c11 } from '../descriptors/data/428.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d697 as d697 } from '../descriptors/data/40.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d697;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryProfileConfigurationInputRequired"]:c0(),["DeliveryProfileOriginPolicyRequest"]:c1(),["SharedCodec1097"]:c2(),["SharedCodec1098"]:c3(),["SharedCodec1101"]:c4(),["SharedCodec1102"]:c5(),["SharedCodec1103"]:c6(),["SharedCodec1114"]:c7(),["SharedCodec1115"]:c8(),["SharedCodec1117"]:c9(),["SharedCodec1118"]:c10(),["SharedCodec1119"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryProfileConfigurationInputRequired(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
