import { d1479 as c0 } from '../descriptors/data/74.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d1479 as d1479 } from '../descriptors/data/74.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1479;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["OrderHandoverInputCarryOut"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderHandoverInputCarryOut(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
