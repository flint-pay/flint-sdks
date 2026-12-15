import { d9232 as c0, d9233 as c1 } from '../descriptors/data/418.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9257 as c2 } from '../descriptors/data/419.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9232 as d9232 } from '../descriptors/data/418.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9232;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryAvailabilityRequest"]:c0(),["DeliveryBlackoutIntervalRequest"]:c1(),["DeliveryWeeklyIntervalRequest"]:c2()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryAvailabilityRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
