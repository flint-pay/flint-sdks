import { d1427 as c0 } from '../descriptors/data/70.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10728 as c1, d10729 as c2, d10730 as c3, d10731 as c4, d10732 as c5, d10733 as c6, d10734 as c7, d10735 as c8 } from '../descriptors/data/505.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10736 as c9, d10737 as c10 } from '../descriptors/data/506.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d1427 as d1427 } from '../descriptors/data/70.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1427;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["OAuthTokenRequest"]:c0(),["SharedCodec2106"]:c1(),["SharedCodec2107"]:c2(),["SharedCodec2108"]:c3(),["SharedCodec2109"]:c4(),["SharedCodec2110"]:c5(),["SharedCodec2111"]:c6(),["SharedCodec2112"]:c7(),["SharedCodec2113"]:c8(),["SharedCodec2114"]:c9(),["SharedCodec2115"]:c10()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOAuthTokenRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
