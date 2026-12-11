import { d424 as c0 } from '../descriptors/data/25.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11476 as c1, d11477 as c7, d11478 as c8, d11479 as c9, d11480 as c10, d11481 as c11, d11482 as c12 } from '../descriptors/data/552.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11382 as c2 } from '../descriptors/data/545.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11492 as c3 } from '../descriptors/data/553.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11385 as c4, d11386 as c5, d11387 as c6 } from '../descriptors/data/546.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9830 as c13 } from '../descriptors/data/453.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d424 as d424 } from '../descriptors/data/25.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d424;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnReceiptRequest"]:c0(),["ReturnReceiptLineItemRequest"]:c1(),["ReturnSourceSystemRequest"]:c2(),["ReturnUnverifiedItem"]:c3(),["SharedCodec2905"]:c4(),["SharedCodec2906"]:c5(),["SharedCodec2907"]:c6(),["SharedCodec2983"]:c7(),["SharedCodec2984"]:c8(),["SharedCodec2985"]:c9(),["SharedCodec2990"]:c10(),["SharedCodec2991"]:c11(),["SharedCodec2992"]:c12(),["SharedCodec487"]:c13()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnReceiptRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
