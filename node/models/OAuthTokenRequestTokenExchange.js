import { d1428 as c0 } from '../descriptors/data/71.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10706 as c1, d10707 as c2, d10708 as c3, d10709 as c4 } from '../descriptors/data/502.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10715 as c5 } from '../descriptors/data/503.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d1428 as d1428 } from '../descriptors/data/71.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1428;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["OAuthTokenRequestTokenExchange"]:c0(),["SharedCodec2103"]:c1(),["SharedCodec2104"]:c2(),["SharedCodec2105"]:c3(),["SharedCodec2106"]:c4(),["SharedCodec2112"]:c5()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOAuthTokenRequestTokenExchange(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
