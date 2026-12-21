import { d11721 as c0 } from '../descriptors/data/566.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d11721 as d11721 } from '../descriptors/data/566.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11721;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AutomaticShipmentCompletionSettingsRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeAutomaticShipmentCompletionSettingsRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
