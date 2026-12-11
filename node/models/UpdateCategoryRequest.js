import { d8637 as c0, d8638 as c1, d8636 as c2 } from '../descriptors/data/383.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8297 as c3 } from '../descriptors/data/349.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8297 as d8297 } from '../descriptors/data/349.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8297;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3306"]:c0(),["SharedCodec3307"]:c1(),["SharedCodec3308"]:c2(),["UpdateCategoryRequest"]:c3()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateCategoryRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
