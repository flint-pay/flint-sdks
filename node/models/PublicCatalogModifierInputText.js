import { d1738 as c0 } from '../descriptors/data/86.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10636 as c1 } from '../descriptors/data/503.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9004 as c2, d9005 as c3 } from '../descriptors/data/407.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d1738 as d1738 } from '../descriptors/data/86.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1738;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["PublicCatalogModifierInputText"]:c0(),["PublicCatalogTextModifierRequest"]:c1(),["SharedCodec504"]:c2(),["SharedCodec505"]:c3()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePublicCatalogModifierInputText(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
