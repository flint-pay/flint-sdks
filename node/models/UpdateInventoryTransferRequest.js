import { d9590 as c0, d9591 as c1, d9592 as c2 } from '../descriptors/data/441.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8001 as c3 } from '../descriptors/data/339.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8001 as d8001 } from '../descriptors/data/339.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8001;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3223"]:c0(),["SharedCodec3224"]:c1(),["SharedCodec3225"]:c2(),["UpdateInventoryTransferRequest"]:c3()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateInventoryTransferRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
