import { d10620 as c0 } from '../descriptors/data/503.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d10620 as d10620 } from '../descriptors/data/503.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10620;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutMarketingOptInPatchRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCheckoutMarketingOptInPatchRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
