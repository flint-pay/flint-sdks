import { d8334 as c0 } from '../descriptors/data/352.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8334 as d8334 } from '../descriptors/data/352.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8334;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["UpdateNotificationContactRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateNotificationContactRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
