import { d2050 as c0 } from '../descriptors/data/102.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d2050 as d2050 } from '../descriptors/data/102.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d2050;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SendNotificationContactConfirmationRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSendNotificationContactConfirmationRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
