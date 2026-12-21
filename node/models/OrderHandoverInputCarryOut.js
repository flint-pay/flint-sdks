import { d1478 as c0 } from '../descriptors/data/74.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d1478 as d1478 } from '../descriptors/data/74.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1478;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["OrderHandoverInputCarryOut"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOrderHandoverInputCarryOut(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
