import { d1739 as c0 } from '../descriptors/data/86.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10645 as c1 } from '../descriptors/data/504.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9014 as c2, d9015 as c3 } from '../descriptors/data/408.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d1739 as d1739 } from '../descriptors/data/86.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1739;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["PublicCatalogModifierInputText"]:c0(),["PublicCatalogTextModifierRequest"]:c1(),["SharedCodec505"]:c2(),["SharedCodec506"]:c3()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePublicCatalogModifierInputText(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
