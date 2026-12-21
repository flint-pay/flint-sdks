import { d2070 as c0 } from '../descriptors/data/104.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d2070 as d2070 } from '../descriptors/data/104.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d2070;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SendNotificationContactConfirmationRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSendNotificationContactConfirmationRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
