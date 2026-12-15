import { d782 as c0 } from '../descriptors/data/44.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9946 as c1, d9953 as c3, d9954 as c4 } from '../descriptors/data/459.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9866 as c2, d9862 as c5, d9863 as c6, d9864 as c7, d9867 as c8, d9868 as c9, d9869 as c10, d9865 as c11 } from '../descriptors/data/455.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d782 as d782 } from '../descriptors/data/44.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d782;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DepartInventoryTransferRequest"]:c0(),["InventoryProvenanceRequest"]:c1(),["InventorySourceSystemRequest"]:c2(),["SharedCodec1211"]:c3(),["SharedCodec1212"]:c4(),["SharedCodec1532"]:c5(),["SharedCodec1533"]:c6(),["SharedCodec1534"]:c7(),["SharedCodec492"]:c8(),["SharedCodec493"]:c9(),["SharedCodec494"]:c10(),["SharedCodec495"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDepartInventoryTransferRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
