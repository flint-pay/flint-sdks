import { d1423 as c0 } from '../descriptors/data/70.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10706 as c1, d10707 as c2, d10708 as c3, d10709 as c4, d10710 as c5, d10711 as c6, d10712 as c7, d10713 as c8 } from '../descriptors/data/502.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10714 as c9, d10715 as c10 } from '../descriptors/data/503.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d1423 as d1423 } from '../descriptors/data/70.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1423;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["OAuthTokenRequest"]:c0(),["SharedCodec2103"]:c1(),["SharedCodec2104"]:c2(),["SharedCodec2105"]:c3(),["SharedCodec2106"]:c4(),["SharedCodec2107"]:c5(),["SharedCodec2108"]:c6(),["SharedCodec2109"]:c7(),["SharedCodec2110"]:c8(),["SharedCodec2111"]:c9(),["SharedCodec2112"]:c10()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOAuthTokenRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
