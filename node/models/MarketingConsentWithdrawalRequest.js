import { d10345 as c0 } from '../descriptors/data/482.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10345 as d10345 } from '../descriptors/data/482.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10345;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MarketingConsentWithdrawalRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeMarketingConsentWithdrawalRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
