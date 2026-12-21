import { d1432 as c0 } from '../descriptors/data/71.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10722 as c1, d10723 as c2, d10724 as c3, d10725 as c4 } from '../descriptors/data/504.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10731 as c5 } from '../descriptors/data/505.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d1432 as d1432 } from '../descriptors/data/71.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1432;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["OAuthTokenRequestTokenExchange"]:c0(),["SharedCodec2110"]:c1(),["SharedCodec2111"]:c2(),["SharedCodec2112"]:c3(),["SharedCodec2113"]:c4(),["SharedCodec2119"]:c5()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOAuthTokenRequestTokenExchange(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
