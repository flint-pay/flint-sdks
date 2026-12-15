import { d689 as c0 } from '../descriptors/data/40.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9390 as c1 } from '../descriptors/data/426.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9394 as c2, d9395 as c3, d9398 as c4, d9399 as c5, d9400 as c6, d9403 as c7, d9404 as c8, d9405 as c9, d9406 as c10, d9407 as c11 } from '../descriptors/data/427.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d689 as d689 } from '../descriptors/data/40.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d689;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryProfileConfigurationInputRequired"]:c0(),["DeliveryProfileOriginPolicyRequest"]:c1(),["SharedCodec1080"]:c2(),["SharedCodec1081"]:c3(),["SharedCodec1084"]:c4(),["SharedCodec1085"]:c5(),["SharedCodec1086"]:c6(),["SharedCodec1097"]:c7(),["SharedCodec1098"]:c8(),["SharedCodec1100"]:c9(),["SharedCodec1101"]:c10(),["SharedCodec1102"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryProfileConfigurationInputRequired(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
