import { d1311 as c0 } from '../descriptors/data/65.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10233 as c1, d10234 as c2 } from '../descriptors/data/473.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d1311 as d1311 } from '../descriptors/data/65.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1311;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyEnrollmentEarningRuleUpdateRequest"]:c0(),["SharedCodec1965"]:c1(),["SharedCodec1966"]:c2()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyEnrollmentEarningRuleUpdateRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
