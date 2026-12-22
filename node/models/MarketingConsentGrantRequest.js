import { d1367 as c0 } from '../descriptors/data/68.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d1367 as d1367 } from '../descriptors/data/68.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1367;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MarketingConsentGrantRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeMarketingConsentGrantRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
