import { d10004 as c0, d10005 as c1, d10006 as c2 } from '../descriptors/data/461.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8373 as c3 } from '../descriptors/data/355.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8373 as d8373 } from '../descriptors/data/355.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8373;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3390"]:c0(),["SharedCodec3391"]:c1(),["SharedCodec3392"]:c2(),["UpdateInventoryTransferRequest"]:c3()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateInventoryTransferRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
