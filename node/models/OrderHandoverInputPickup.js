import { d1480 as c0 } from '../descriptors/data/74.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9467 as c1 } from '../descriptors/data/430.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d1480 as d1480 } from '../descriptors/data/74.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1480;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["OrderHandoverInputPickup"]:c0(),["SharedCodec229"]:c1()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderHandoverInputPickup(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
