import { d9571 as c0, d9589 as c6, d9590 as c7 } from '../descriptors/data/440.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9491 as c1, d9487 as c3, d9488 as c4, d9489 as c5, d9492 as c12, d9493 as c13, d9494 as c14, d9490 as c15 } from '../descriptors/data/436.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d1763 as c2 } from '../descriptors/data/87.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9591 as c8, d9592 as c9, d9593 as c10, d9594 as c11 } from '../descriptors/data/441.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d1763 as d1763 } from '../descriptors/data/87.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1763;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InventoryProvenanceRequest"]:c0(),["InventorySourceSystemRequest"]:c1(),["ReceiveInventoryTransferRequest"]:c2(),["SharedCodec1488"]:c3(),["SharedCodec1489"]:c4(),["SharedCodec1490"]:c5(),["SharedCodec2644"]:c6(),["SharedCodec2645"]:c7(),["SharedCodec2646"]:c8(),["SharedCodec2647"]:c9(),["SharedCodec2648"]:c10(),["SharedCodec2649"]:c11(),["SharedCodec460"]:c12(),["SharedCodec461"]:c13(),["SharedCodec462"]:c14(),["SharedCodec463"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReceiveInventoryTransferRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
