import { d412 as c0 } from '../descriptors/data/25.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11369 as c1, d11382 as c2, d11370 as c6, d11371 as c7, d11372 as c8 } from '../descriptors/data/545.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11385 as c3, d11386 as c4, d11387 as c5 } from '../descriptors/data/546.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9830 as c9 } from '../descriptors/data/453.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d412 as d412 } from '../descriptors/data/25.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d412;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnInspectionRequest"]:c0(),["ReturnInspectionLineItemRequest"]:c1(),["ReturnSourceSystemRequest"]:c2(),["SharedCodec2905"]:c3(),["SharedCodec2906"]:c4(),["SharedCodec2907"]:c5(),["SharedCodec2924"]:c6(),["SharedCodec2925"]:c7(),["SharedCodec2926"]:c8(),["SharedCodec487"]:c9()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnInspectionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
