import { d9493 as c0, d9494 as c5 } from '../descriptors/data/432.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d12069 as c1, d12070 as c2, d12071 as c3 } from '../descriptors/data/587.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8440 as c4 } from '../descriptors/data/361.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8440 as d8440 } from '../descriptors/data/361.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8440;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3376"]:c0(),["SharedCodec3515"]:c1(),["SharedCodec3516"]:c2(),["SharedCodec3517"]:c3(),["UpdateWebhookEndpointRequest"]:c4(),["WebhookSigningMethod"]:c5()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateWebhookEndpointRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
