import { d1979 as c0 } from '../descriptors/data/99.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d11492 as c1 } from '../descriptors/data/553.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d11478 as c2 } from '../descriptors/data/552.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d1979 as d1979 } from '../descriptors/data/99.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1979;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ReturnReceiptLineItemInputMatched"]:c0(),["ReturnUnverifiedItem"]:c1(),["SharedCodec2984"]:c2()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnReceiptLineItemInputMatched(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
