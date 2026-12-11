import { d8636 as c0 } from '../descriptors/data/383.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8744 as c1 } from '../descriptors/data/391.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d10869 as c2, d10870 as c3, d10871 as c4, d10872 as c5 } from '../descriptors/data/512.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8338 as c6 } from '../descriptors/data/353.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8338 as d8338 } from '../descriptors/data/353.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8338;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3308"]:c0(),["SharedCodec3311"]:c1(),["SharedCodec3382"]:c2(),["SharedCodec3383"]:c3(),["SharedCodec3384"]:c4(),["SharedCodec3385"]:c5(),["UpdatePackageRequest"]:c6()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdatePackageRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
