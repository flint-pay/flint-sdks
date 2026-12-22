import { d11073 as c0 } from '../descriptors/data/522.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11146 as c1 } from '../descriptors/data/529.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11073 as d11073 } from '../descriptors/data/522.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11073;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutBuyerFieldsPatchRequest"]:c0(),["CheckoutMarketingOptInPatchRequest"]:c1()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCheckoutBuyerFieldsPatchRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
