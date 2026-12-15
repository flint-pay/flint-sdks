import { d254 as c0 } from '../descriptors/data/12.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9946 as c1 } from '../descriptors/data/459.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9866 as c2, d9862 as c3, d9863 as c4, d9864 as c5, d9867 as c8, d9868 as c9, d9869 as c10, d9865 as c11 } from '../descriptors/data/455.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9934 as c6, d9935 as c7 } from '../descriptors/data/458.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d254 as d254 } from '../descriptors/data/12.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d254;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ConsumeInventoryReservationRequest"]:c0(),["InventoryProvenanceRequest"]:c1(),["InventorySourceSystemRequest"]:c2(),["SharedCodec1532"]:c3(),["SharedCodec1533"]:c4(),["SharedCodec1534"]:c5(),["SharedCodec365"]:c6(),["SharedCodec366"]:c7(),["SharedCodec492"]:c8(),["SharedCodec493"]:c9(),["SharedCodec494"]:c10(),["SharedCodec495"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeConsumeInventoryReservationRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
