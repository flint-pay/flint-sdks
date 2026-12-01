import { d9098 as c0, d9099 as c5 } from '../descriptors/data/413.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d11538 as c1, d11539 as c2, d11540 as c3 } from '../descriptors/data/557.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8077 as c4 } from '../descriptors/data/345.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d8077 as d8077 } from '../descriptors/data/345.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8077;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3213"]:c0(),["SharedCodec3347"]:c1(),["SharedCodec3348"]:c2(),["SharedCodec3349"]:c3(),["UpdateWebhookEndpointRequest"]:c4(),["WebhookSigningMethod"]:c5()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateWebhookEndpointRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
