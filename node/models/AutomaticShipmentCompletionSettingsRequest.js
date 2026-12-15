import { d11682 as c0 } from '../descriptors/data/564.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11682 as d11682 } from '../descriptors/data/564.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11682;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AutomaticShipmentCompletionSettingsRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeAutomaticShipmentCompletionSettingsRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
