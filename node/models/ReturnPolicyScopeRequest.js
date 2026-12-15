import { d11443 as c0 } from '../descriptors/data/550.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11463 as c1, d11464 as c2, d11465 as c3, d11466 as c4 } from '../descriptors/data/551.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11443 as d11443 } from '../descriptors/data/550.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11443;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ReturnPolicyScopeRequest"]:c0(),["SharedCodec2991"]:c1(),["SharedCodec2992"]:c2(),["SharedCodec2993"]:c3(),["SharedCodec2994"]:c4()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnPolicyScopeRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
