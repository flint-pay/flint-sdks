import { d1371 as c0 } from '../descriptors/data/68.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d1371 as d1371 } from '../descriptors/data/68.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1371;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MarketingConsentGrantRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeMarketingConsentGrantRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
