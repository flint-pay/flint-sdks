import { d1417 as c0 } from '../descriptors/data/70.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10651 as c1, d10652 as c2, d10653 as c3, d10654 as c4, d10655 as c5, d10656 as c6, d10657 as c7, d10658 as c8 } from '../descriptors/data/500.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10659 as c9, d10660 as c10 } from '../descriptors/data/501.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d1417 as d1417 } from '../descriptors/data/70.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1417;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["OAuthTokenRequest"]:c0(),["SharedCodec2076"]:c1(),["SharedCodec2077"]:c2(),["SharedCodec2078"]:c3(),["SharedCodec2079"]:c4(),["SharedCodec2080"]:c5(),["SharedCodec2081"]:c6(),["SharedCodec2082"]:c7(),["SharedCodec2083"]:c8(),["SharedCodec2084"]:c9(),["SharedCodec2085"]:c10()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOAuthTokenRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
