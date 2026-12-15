import { d1419 as c0 } from '../descriptors/data/70.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10689 as c1, d10690 as c2, d10691 as c3, d10692 as c4, d10693 as c5, d10694 as c6, d10695 as c7, d10696 as c8 } from '../descriptors/data/503.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10697 as c9, d10698 as c10 } from '../descriptors/data/504.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d1419 as d1419 } from '../descriptors/data/70.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1419;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["OAuthTokenRequest"]:c0(),["SharedCodec2088"]:c1(),["SharedCodec2089"]:c2(),["SharedCodec2090"]:c3(),["SharedCodec2091"]:c4(),["SharedCodec2092"]:c5(),["SharedCodec2093"]:c6(),["SharedCodec2094"]:c7(),["SharedCodec2095"]:c8(),["SharedCodec2096"]:c9(),["SharedCodec2097"]:c10()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeOAuthTokenRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
