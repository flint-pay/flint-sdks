import { d11648 as c0, d11649 as c1 } from '../descriptors/data/561.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8265 as c2 } from '../descriptors/data/348.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8265 as d8265 } from '../descriptors/data/348.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8265;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3269"]:c0(),["SharedCodec3270"]:c1(),["TaxSettingsRequest"]:c2()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeTaxSettingsRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
