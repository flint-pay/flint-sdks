import { d1299 as c0 } from '../descriptors/data/65.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10161 as c1, d10162 as c2 } from '../descriptors/data/469.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d1299 as d1299 } from '../descriptors/data/65.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1299;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyEnrollmentEarningRuleCreateRequest"]:c0(),["SharedCodec1934"]:c1(),["SharedCodec1935"]:c2()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyEnrollmentEarningRuleCreateRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
