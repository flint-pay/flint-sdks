import { d9355 as c0 } from '../descriptors/data/424.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9368 as c1, d9369 as c2, d9370 as c3, d9371 as c4, d9372 as c5 } from '../descriptors/data/425.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9355 as d9355 } from '../descriptors/data/424.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9355;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryProfileOriginPolicyRequest"]:c0(),["SharedCodec1085"]:c1(),["SharedCodec1086"]:c2(),["SharedCodec1088"]:c3(),["SharedCodec1089"]:c4(),["SharedCodec1090"]:c5()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryProfileOriginPolicyRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
