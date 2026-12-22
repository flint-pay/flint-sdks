import { d9470 as c0, d9471 as c5 } from '../descriptors/data/430.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d12038 as c1, d12039 as c2, d12040 as c3 } from '../descriptors/data/583.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8421 as c4 } from '../descriptors/data/360.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8421 as d8421 } from '../descriptors/data/360.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8421;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3375"]:c0(),["SharedCodec3514"]:c1(),["SharedCodec3515"]:c2(),["SharedCodec3516"]:c3(),["UpdateWebhookEndpointRequest"]:c4(),["WebhookSigningMethod"]:c5()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateWebhookEndpointRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
