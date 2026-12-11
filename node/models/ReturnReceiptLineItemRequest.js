import { d11476 as c0, d11477 as c2, d11478 as c3, d11479 as c4, d11480 as c5, d11481 as c6, d11482 as c7 } from '../descriptors/data/552.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11492 as c1 } from '../descriptors/data/553.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11476 as d11476 } from '../descriptors/data/552.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11476;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ReturnReceiptLineItemRequest"]:c0(),["ReturnUnverifiedItem"]:c1(),["SharedCodec2983"]:c2(),["SharedCodec2984"]:c3(),["SharedCodec2985"]:c4(),["SharedCodec2990"]:c5(),["SharedCodec2991"]:c6(),["SharedCodec2992"]:c7()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnReceiptLineItemRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
