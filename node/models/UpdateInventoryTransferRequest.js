import { d9974 as c0, d9975 as c1, d9976 as c2 } from '../descriptors/data/460.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8343 as c3 } from '../descriptors/data/353.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8343 as d8343 } from '../descriptors/data/353.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8343;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3355"]:c0(),["SharedCodec3356"]:c1(),["SharedCodec3357"]:c2(),["UpdateInventoryTransferRequest"]:c3()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateInventoryTransferRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
