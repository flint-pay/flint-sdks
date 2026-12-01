import { d1265 as c0 } from '../descriptors/data/63.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d1265 as d1265 } from '../descriptors/data/63.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1265;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MarkFulfillmentNoShowRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeMarkFulfillmentNoShowRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
