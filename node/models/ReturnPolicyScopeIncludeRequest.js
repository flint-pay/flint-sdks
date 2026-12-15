import { d1979 as c0 } from '../descriptors/data/99.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11466 as c1 } from '../descriptors/data/551.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d1979 as d1979 } from '../descriptors/data/99.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1979;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ReturnPolicyScopeIncludeRequest"]:c0(),["SharedCodec2994"]:c1()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnPolicyScopeIncludeRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
