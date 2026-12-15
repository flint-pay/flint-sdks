import { d295 as c0 } from '../descriptors/data/15.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9387 as c1, d9390 as c2 } from '../descriptors/data/426.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8660 as c3 } from '../descriptors/data/385.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9394 as c4, d9395 as c5, d9396 as c6, d9397 as c7, d9398 as c8, d9399 as c9, d9400 as c10, d9401 as c11, d9402 as c12, d9403 as c13, d9404 as c14, d9405 as c15, d9406 as c16, d9407 as c17 } from '../descriptors/data/427.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d295 as d295 } from '../descriptors/data/15.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d295;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateDeliveryProfileRequest"]:c0(),["DeliveryProfileConfigurationRequest"]:c1(),["DeliveryProfileOriginPolicyRequest"]:c2(),["MetadataRequest"]:c3(),["SharedCodec1080"]:c4(),["SharedCodec1081"]:c5(),["SharedCodec1082"]:c6(),["SharedCodec1083"]:c7(),["SharedCodec1084"]:c8(),["SharedCodec1085"]:c9(),["SharedCodec1086"]:c10(),["SharedCodec1093"]:c11(),["SharedCodec1094"]:c12(),["SharedCodec1097"]:c13(),["SharedCodec1098"]:c14(),["SharedCodec1100"]:c15(),["SharedCodec1101"]:c16(),["SharedCodec1102"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateDeliveryProfileRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
