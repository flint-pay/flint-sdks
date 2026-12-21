import { d1427 as c0 } from '../descriptors/data/70.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10721 as c1, d10722 as c2, d10723 as c3, d10724 as c4, d10725 as c5, d10726 as c6, d10727 as c7, d10728 as c8 } from '../descriptors/data/504.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10729 as c9, d10730 as c10 } from '../descriptors/data/505.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d1427 as d1427 } from '../descriptors/data/70.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1427;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["OAuthTokenRequest"]:c0(),["SharedCodec2105"]:c1(),["SharedCodec2106"]:c2(),["SharedCodec2107"]:c3(),["SharedCodec2108"]:c4(),["SharedCodec2109"]:c5(),["SharedCodec2110"]:c6(),["SharedCodec2111"]:c7(),["SharedCodec2112"]:c8(),["SharedCodec2113"]:c9(),["SharedCodec2114"]:c10()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOAuthTokenRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
