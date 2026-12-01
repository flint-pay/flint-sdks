import { d8710 as c0, d8711 as c1 } from '../descriptors/data/392.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8710 as d8710 } from '../descriptors/data/392.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8710;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MarketingConsentRequest"]:c0(),["SharedCodec1880"]:c1()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeMarketingConsentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
