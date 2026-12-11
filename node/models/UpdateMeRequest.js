import { d10301 as c0 } from '../descriptors/data/479.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8328 as c1 } from '../descriptors/data/352.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8328 as d8328 } from '../descriptors/data/352.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8328;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MarketingConsentWithdrawalRequest"]:c0(),["UpdateMeRequest"]:c1()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateMeRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
