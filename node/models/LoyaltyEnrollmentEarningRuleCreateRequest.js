import { d1301 as c0 } from '../descriptors/data/65.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10196 as c1, d10197 as c2 } from '../descriptors/data/471.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d1301 as d1301 } from '../descriptors/data/65.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1301;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyEnrollmentEarningRuleCreateRequest"]:c0(),["SharedCodec1946"]:c1(),["SharedCodec1947"]:c2()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyEnrollmentEarningRuleCreateRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
