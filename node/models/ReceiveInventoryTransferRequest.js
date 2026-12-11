import { d9911 as c0, d9929 as c6, d9930 as c7 } from '../descriptors/data/457.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9831 as c1, d9827 as c3, d9828 as c4, d9829 as c5, d9832 as c12, d9833 as c13, d9834 as c14, d9830 as c15 } from '../descriptors/data/453.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d1855 as c2 } from '../descriptors/data/92.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9931 as c8, d9932 as c9, d9933 as c10, d9934 as c11 } from '../descriptors/data/458.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d1855 as d1855 } from '../descriptors/data/92.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1855;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InventoryProvenanceRequest"]:c0(),["InventorySourceSystemRequest"]:c1(),["ReceiveInventoryTransferRequest"]:c2(),["SharedCodec1520"]:c3(),["SharedCodec1521"]:c4(),["SharedCodec1522"]:c5(),["SharedCodec2758"]:c6(),["SharedCodec2759"]:c7(),["SharedCodec2760"]:c8(),["SharedCodec2761"]:c9(),["SharedCodec2762"]:c10(),["SharedCodec2763"]:c11(),["SharedCodec484"]:c12(),["SharedCodec485"]:c13(),["SharedCodec486"]:c14(),["SharedCodec487"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReceiveInventoryTransferRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
