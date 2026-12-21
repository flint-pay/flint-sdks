import { d1311 as c0 } from '../descriptors/data/65.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10227 as c1, d10228 as c2 } from '../descriptors/data/472.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d1311 as d1311 } from '../descriptors/data/65.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1311;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["LoyaltyEnrollmentEarningRuleUpdateRequest"]:c0(),["SharedCodec1969"]:c1(),["SharedCodec1970"]:c2()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeLoyaltyEnrollmentEarningRuleUpdateRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
