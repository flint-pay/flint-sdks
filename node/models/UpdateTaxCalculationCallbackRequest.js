import { d9099 as c0 } from '../descriptors/data/410.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9421 as c1, d9420 as c2, d9422 as c5 } from '../descriptors/data/428.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d11919 as c3 } from '../descriptors/data/578.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8380 as c4 } from '../descriptors/data/357.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8380 as d8380 } from '../descriptors/data/357.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8380;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["SharedCodec3319"]:c0(),["SharedCodec3325"]:c1(),["SharedCodec3326"]:c2(),["TaxCalculationCallbackConfigurationPatchRequest"]:c3(),["UpdateTaxCalculationCallbackRequest"]:c4(),["WebhookSigningMethod"]:c5()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateTaxCalculationCallbackRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
