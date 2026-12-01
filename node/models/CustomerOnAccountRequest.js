import { d8753 as c0, d8755 as c1 } from '../descriptors/data/394.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8753 as d8753 } from '../descriptors/data/394.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8753;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CustomerOnAccountRequest"]:c0(),["SharedCodec746"]:c1()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCustomerOnAccountRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
