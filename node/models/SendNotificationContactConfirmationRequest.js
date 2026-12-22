import { d2064 as c0 } from '../descriptors/data/104.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d2064 as d2064 } from '../descriptors/data/104.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d2064;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SendNotificationContactConfirmationRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSendNotificationContactConfirmationRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
