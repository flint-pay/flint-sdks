import { d1427 as c0 } from '../descriptors/data/70.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10722 as c1, d10723 as c2, d10724 as c3, d10725 as c4, d10726 as c5, d10727 as c6, d10728 as c7, d10729 as c8 } from '../descriptors/data/504.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10730 as c9, d10731 as c10 } from '../descriptors/data/505.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d1427 as d1427 } from '../descriptors/data/70.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1427;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["OAuthTokenRequest"]:c0(),["SharedCodec2110"]:c1(),["SharedCodec2111"]:c2(),["SharedCodec2112"]:c3(),["SharedCodec2113"]:c4(),["SharedCodec2114"]:c5(),["SharedCodec2115"]:c6(),["SharedCodec2116"]:c7(),["SharedCodec2117"]:c8(),["SharedCodec2118"]:c9(),["SharedCodec2119"]:c10()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOAuthTokenRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
