import { d2050 as c0 } from '../descriptors/data/102.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d2050 as d2050 } from '../descriptors/data/102.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d2050;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SendNotificationContactConfirmationRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSendNotificationContactConfirmationRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
