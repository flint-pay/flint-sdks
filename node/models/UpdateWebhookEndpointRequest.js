import { d9421 as c0, d9422 as c5 } from '../descriptors/data/428.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11970 as c1, d11971 as c2, d11972 as c3 } from '../descriptors/data/580.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8383 as c4 } from '../descriptors/data/357.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8383 as d8383 } from '../descriptors/data/357.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8383;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3325"]:c0(),["SharedCodec3464"]:c1(),["SharedCodec3465"]:c2(),["SharedCodec3466"]:c3(),["UpdateWebhookEndpointRequest"]:c4(),["WebhookSigningMethod"]:c5()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateWebhookEndpointRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
