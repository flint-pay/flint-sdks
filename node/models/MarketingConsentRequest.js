import { d9103 as c0 } from '../descriptors/data/410.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9104 as c1 } from '../descriptors/data/411.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9103 as d9103 } from '../descriptors/data/410.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9103;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MarketingConsentRequest"]:c0(),["SharedCodec2038"]:c1()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeMarketingConsentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
