import { d9456 as c0, d9457 as c5 } from '../descriptors/data/430.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d12024 as c1, d12025 as c2, d12026 as c3 } from '../descriptors/data/584.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8408 as c4 } from '../descriptors/data/359.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8408 as d8408 } from '../descriptors/data/359.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8408;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3343"]:c0(),["SharedCodec3482"]:c1(),["SharedCodec3483"]:c2(),["SharedCodec3484"]:c3(),["UpdateWebhookEndpointRequest"]:c4(),["WebhookSigningMethod"]:c5()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateWebhookEndpointRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
