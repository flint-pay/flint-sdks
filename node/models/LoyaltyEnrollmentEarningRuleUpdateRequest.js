import { d1301 as c0 } from '../descriptors/data/65.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d10161 as c1, d10162 as c2 } from '../descriptors/data/469.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d1301 as d1301 } from '../descriptors/data/65.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1301;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyEnrollmentEarningRuleUpdateRequest"]:c0(),["SharedCodec1934"]:c1(),["SharedCodec1935"]:c2()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyEnrollmentEarningRuleUpdateRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
