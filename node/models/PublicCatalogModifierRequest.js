import { d10633 as c0, d10636 as c1, d10643 as c2, d10644 as c3 } from '../descriptors/data/503.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9003 as c4, d9004 as c5, d9005 as c6 } from '../descriptors/data/407.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10633 as d10633 } from '../descriptors/data/503.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10633;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["PublicCatalogModifierRequest"]:c0(),["PublicCatalogTextModifierRequest"]:c1(),["SharedCodec2611"]:c2(),["SharedCodec2612"]:c3(),["SharedCodec502"]:c4(),["SharedCodec504"]:c5(),["SharedCodec505"]:c6()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePublicCatalogModifierRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
