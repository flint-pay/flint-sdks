import { d9580 as c0, d9598 as c6, d9599 as c7 } from '../descriptors/data/441.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9500 as c1, d9496 as c3, d9497 as c4, d9498 as c5, d9501 as c12, d9502 as c13, d9503 as c14, d9499 as c15 } from '../descriptors/data/437.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d1764 as c2 } from '../descriptors/data/87.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9600 as c8, d9601 as c9, d9602 as c10, d9603 as c11 } from '../descriptors/data/442.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d1764 as d1764 } from '../descriptors/data/87.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1764;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InventoryProvenanceRequest"]:c0(),["InventorySourceSystemRequest"]:c1(),["ReceiveInventoryTransferRequest"]:c2(),["SharedCodec1491"]:c3(),["SharedCodec1492"]:c4(),["SharedCodec1493"]:c5(),["SharedCodec2646"]:c6(),["SharedCodec2647"]:c7(),["SharedCodec2648"]:c8(),["SharedCodec2649"]:c9(),["SharedCodec2650"]:c10(),["SharedCodec2651"]:c11(),["SharedCodec461"]:c12(),["SharedCodec462"]:c13(),["SharedCodec463"]:c14(),["SharedCodec464"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReceiveInventoryTransferRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
