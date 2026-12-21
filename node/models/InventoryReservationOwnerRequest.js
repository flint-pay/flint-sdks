import { d9953 as c0 } from '../descriptors/data/459.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9953 as d9953 } from '../descriptors/data/459.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9953;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InventoryReservationOwnerRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInventoryReservationOwnerRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
