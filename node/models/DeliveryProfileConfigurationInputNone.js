import { d687 as c0 } from '../descriptors/data/40.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9390 as c1 } from '../descriptors/data/426.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9396 as c2, d9397 as c3, d9403 as c4, d9404 as c5, d9405 as c6, d9406 as c7, d9407 as c8 } from '../descriptors/data/427.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d687 as d687 } from '../descriptors/data/40.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d687;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryProfileConfigurationInputNone"]:c0(),["DeliveryProfileOriginPolicyRequest"]:c1(),["SharedCodec1082"]:c2(),["SharedCodec1083"]:c3(),["SharedCodec1097"]:c4(),["SharedCodec1098"]:c5(),["SharedCodec1100"]:c6(),["SharedCodec1101"]:c7(),["SharedCodec1102"]:c8()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryProfileConfigurationInputNone(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
