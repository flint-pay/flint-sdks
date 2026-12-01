import { d759 as c0 } from '../descriptors/data/42.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9571 as c1, d9578 as c3, d9579 as c4 } from '../descriptors/data/440.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9491 as c2, d9487 as c5, d9488 as c6, d9489 as c7, d9492 as c8, d9493 as c9, d9494 as c10, d9490 as c11 } from '../descriptors/data/436.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d759 as d759 } from '../descriptors/data/42.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d759;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DepartInventoryTransferRequest"]:c0(),["InventoryProvenanceRequest"]:c1(),["InventorySourceSystemRequest"]:c2(),["SharedCodec1171"]:c3(),["SharedCodec1172"]:c4(),["SharedCodec1488"]:c5(),["SharedCodec1489"]:c6(),["SharedCodec1490"]:c7(),["SharedCodec460"]:c8(),["SharedCodec461"]:c9(),["SharedCodec462"]:c10(),["SharedCodec463"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDepartInventoryTransferRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
