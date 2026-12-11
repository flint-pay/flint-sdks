import { d159 as c0 } from '../descriptors/data/8.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d159 as d159 } from '../descriptors/data/8.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d159;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CancelReturnDispositionRequest"]:c0()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCancelReturnDispositionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
