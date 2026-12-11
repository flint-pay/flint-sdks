import { d9888 as c0 } from '../descriptors/data/456.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9888 as d9888 } from '../descriptors/data/456.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9888;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InventoryReservationOwnerRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInventoryReservationOwnerRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
