import { d1307 as c0 } from '../descriptors/data/65.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10203 as c1, d10204 as c2 } from '../descriptors/data/470.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d1307 as d1307 } from '../descriptors/data/65.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1307;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyEnrollmentEarningRuleUpdateRequest"]:c0(),["SharedCodec1962"]:c1(),["SharedCodec1963"]:c2()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyEnrollmentEarningRuleUpdateRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
