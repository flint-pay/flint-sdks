import { d9911 as c0 } from '../descriptors/data/457.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9831 as c1, d9827 as c3, d9828 as c4, d9829 as c5, d9832 as c8, d9833 as c9, d9834 as c10, d9830 as c11 } from '../descriptors/data/453.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d1961 as c2 } from '../descriptors/data/97.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9937 as c6, d9938 as c7 } from '../descriptors/data/458.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d1961 as d1961 } from '../descriptors/data/97.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1961;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InventoryProvenanceRequest"]:c0(),["InventorySourceSystemRequest"]:c1(),["ReturnInventoryTransferToOriginRequest"]:c2(),["SharedCodec1520"]:c3(),["SharedCodec1521"]:c4(),["SharedCodec1522"]:c5(),["SharedCodec2929"]:c6(),["SharedCodec2930"]:c7(),["SharedCodec484"]:c8(),["SharedCodec485"]:c9(),["SharedCodec486"]:c10(),["SharedCodec487"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnInventoryTransferToOriginRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
