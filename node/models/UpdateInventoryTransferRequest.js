import { d9939 as c0, d9940 as c1, d9941 as c2 } from '../descriptors/data/458.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8318 as c3 } from '../descriptors/data/351.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8318 as d8318 } from '../descriptors/data/351.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8318;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3337"]:c0(),["SharedCodec3338"]:c1(),["SharedCodec3339"]:c2(),["UpdateInventoryTransferRequest"]:c3()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateInventoryTransferRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
