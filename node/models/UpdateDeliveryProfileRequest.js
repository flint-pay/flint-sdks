import { d9387 as c0, d9390 as c1 } from '../descriptors/data/426.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9394 as c2, d9395 as c3, d9396 as c4, d9397 as c5, d9398 as c6, d9399 as c7, d9400 as c8, d9401 as c9, d9402 as c10, d9403 as c11, d9404 as c12, d9405 as c13, d9406 as c14, d9407 as c15 } from '../descriptors/data/427.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8661 as c16 } from '../descriptors/data/385.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8780 as c17 } from '../descriptors/data/392.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9134 as c18 } from '../descriptors/data/412.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8331 as c19 } from '../descriptors/data/353.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8331 as d8331 } from '../descriptors/data/353.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8331;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryProfileConfigurationRequest"]:c0(),["DeliveryProfileOriginPolicyRequest"]:c1(),["SharedCodec1080"]:c2(),["SharedCodec1081"]:c3(),["SharedCodec1082"]:c4(),["SharedCodec1083"]:c5(),["SharedCodec1084"]:c6(),["SharedCodec1085"]:c7(),["SharedCodec1086"]:c8(),["SharedCodec1093"]:c9(),["SharedCodec1094"]:c10(),["SharedCodec1097"]:c11(),["SharedCodec1098"]:c12(),["SharedCodec1100"]:c13(),["SharedCodec1101"]:c14(),["SharedCodec1102"]:c15(),["SharedCodec3326"]:c16(),["SharedCodec3329"]:c17(),["SharedCodec3337"]:c18(),["UpdateDeliveryProfileRequest"]:c19()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateDeliveryProfileRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
