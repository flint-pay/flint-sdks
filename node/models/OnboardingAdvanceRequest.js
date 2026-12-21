import { d1434 as c0 } from '../descriptors/data/72.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10766 as c1 } from '../descriptors/data/506.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10770 as c2 } from '../descriptors/data/507.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d1434 as d1434 } from '../descriptors/data/72.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1434;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["OnboardingAdvanceRequest"]:c0(),["OnboardingProfileRequest"]:c1(),["SharedCodec2136"]:c2()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOnboardingAdvanceRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
