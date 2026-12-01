import { d10645 as c0 } from '../descriptors/data/504.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8243 as c1 } from '../descriptors/data/363.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10645 as d10645 } from '../descriptors/data/504.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10645;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["PublicCatalogTextModifierRequest"]:c0(),["TextModifierRequest"]:c1()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePublicCatalogTextModifierRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
