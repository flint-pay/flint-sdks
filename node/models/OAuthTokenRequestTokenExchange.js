import { d1432 as c0 } from '../descriptors/data/71.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10728 as c1, d10729 as c2, d10730 as c3, d10731 as c4 } from '../descriptors/data/505.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10737 as c5 } from '../descriptors/data/506.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d1432 as d1432 } from '../descriptors/data/71.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1432;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["OAuthTokenRequestTokenExchange"]:c0(),["SharedCodec2106"]:c1(),["SharedCodec2107"]:c2(),["SharedCodec2108"]:c3(),["SharedCodec2109"]:c4(),["SharedCodec2115"]:c5()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOAuthTokenRequestTokenExchange(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
