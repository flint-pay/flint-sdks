import { d1423 as c0 } from '../descriptors/data/70.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10707 as c1, d10708 as c2, d10709 as c3, d10710 as c4, d10711 as c5, d10712 as c6, d10713 as c7, d10714 as c8 } from '../descriptors/data/503.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10715 as c9, d10716 as c10 } from '../descriptors/data/504.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d1423 as d1423 } from '../descriptors/data/70.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1423;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["OAuthTokenRequest"]:c0(),["SharedCodec2101"]:c1(),["SharedCodec2102"]:c2(),["SharedCodec2103"]:c3(),["SharedCodec2104"]:c4(),["SharedCodec2105"]:c5(),["SharedCodec2106"]:c6(),["SharedCodec2107"]:c7(),["SharedCodec2108"]:c8(),["SharedCodec2109"]:c9(),["SharedCodec2110"]:c10()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOAuthTokenRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
