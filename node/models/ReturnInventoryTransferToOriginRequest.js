import { d9562 as c0 } from '../descriptors/data/440.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9482 as c1, d9478 as c3, d9479 as c4, d9480 as c5, d9483 as c8, d9484 as c9, d9485 as c10, d9481 as c11 } from '../descriptors/data/436.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d1869 as c2 } from '../descriptors/data/93.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9588 as c6, d9589 as c7 } from '../descriptors/data/441.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d1869 as d1869 } from '../descriptors/data/93.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1869;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["InventoryProvenanceRequest"]:c0(),["InventorySourceSystemRequest"]:c1(),["ReturnInventoryTransferToOriginRequest"]:c2(),["SharedCodec1488"]:c3(),["SharedCodec1489"]:c4(),["SharedCodec1490"]:c5(),["SharedCodec2815"]:c6(),["SharedCodec2816"]:c7(),["SharedCodec460"]:c8(),["SharedCodec461"]:c9(),["SharedCodec462"]:c10(),["SharedCodec463"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnInventoryTransferToOriginRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
