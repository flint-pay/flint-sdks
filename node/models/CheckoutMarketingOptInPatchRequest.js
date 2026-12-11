import { d11087 as c0 } from '../descriptors/data/527.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11087 as d11087 } from '../descriptors/data/527.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11087;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutMarketingOptInPatchRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCheckoutMarketingOptInPatchRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
