import { d1309 as c0 } from '../descriptors/data/65.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10226 as c1, d10227 as c2 } from '../descriptors/data/472.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d1309 as d1309 } from '../descriptors/data/65.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1309;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyEnrollmentEarningRuleCreateRequest"]:c0(),["SharedCodec1964"]:c1(),["SharedCodec1965"]:c2()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyEnrollmentEarningRuleCreateRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
