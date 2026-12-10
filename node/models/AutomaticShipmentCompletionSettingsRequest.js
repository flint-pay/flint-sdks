import { d11630 as c0 } from '../descriptors/data/560.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11630 as d11630 } from '../descriptors/data/560.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11630;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AutomaticShipmentCompletionSettingsRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeAutomaticShipmentCompletionSettingsRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
