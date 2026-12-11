import { d9911 as c0 } from '../descriptors/data/457.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9831 as c1, d9827 as c2, d9828 as c3, d9829 as c4, d9832 as c5, d9833 as c6, d9834 as c7, d9830 as c8 } from '../descriptors/data/453.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9911 as d9911 } from '../descriptors/data/457.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9911;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InventoryProvenanceRequest"]:c0(),["InventorySourceSystemRequest"]:c1(),["SharedCodec1520"]:c2(),["SharedCodec1521"]:c3(),["SharedCodec1522"]:c4(),["SharedCodec484"]:c5(),["SharedCodec485"]:c6(),["SharedCodec486"]:c7(),["SharedCodec487"]:c8()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeInventoryProvenanceRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
