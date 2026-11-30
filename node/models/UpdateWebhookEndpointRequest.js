import { d9079 as c0, d9080 as c5 } from '../descriptors/data/412.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d11516 as c1, d11517 as c2, d11518 as c3 } from '../descriptors/data/556.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8063 as c4 } from '../descriptors/data/345.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8063 as d8063 } from '../descriptors/data/345.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8063;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3211"]:c0(),["SharedCodec3343"]:c1(),["SharedCodec3344"]:c2(),["SharedCodec3345"]:c3(),["UpdateWebhookEndpointRequest"]:c4(),["WebhookSigningMethod"]:c5()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateWebhookEndpointRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
