import { d8571 as c0, d8572 as c1, d8557 as c3 } from '../descriptors/data/378.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8585 as c2, d8586 as c4, d8587 as c5 } from '../descriptors/data/379.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8295 as c6 } from '../descriptors/data/349.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8295 as d8295 } from '../descriptors/data/349.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8295;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3304"]:c0(),["SharedCodec3305"]:c1(),["SharedCodec367"]:c2(),["SharedCodec5"]:c3(),["SharedCodec618"]:c4(),["SharedCodec619"]:c5(),["UpdateAPIKeyRequest"]:c6()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateAPIKeyRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
