import { d10642 as c0, d10645 as c1, d10652 as c2, d10653 as c3 } from '../descriptors/data/504.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9013 as c4, d9014 as c5, d9015 as c6 } from '../descriptors/data/408.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10642 as d10642 } from '../descriptors/data/504.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10642;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["PublicCatalogModifierRequest"]:c0(),["PublicCatalogTextModifierRequest"]:c1(),["SharedCodec2613"]:c2(),["SharedCodec2614"]:c3(),["SharedCodec503"]:c4(),["SharedCodec505"]:c5(),["SharedCodec506"]:c6()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePublicCatalogModifierRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
