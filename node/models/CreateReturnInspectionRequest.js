import { d393 as c0 } from '../descriptors/data/23.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10945 as c1, d10946 as c6, d10947 as c7, d10948 as c8 } from '../descriptors/data/522.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10958 as c2, d10961 as c3, d10962 as c4, d10963 as c5 } from '../descriptors/data/523.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d9499 as c9 } from '../descriptors/data/437.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d393 as d393 } from '../descriptors/data/23.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d393;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnInspectionRequest"]:c0(),["ReturnInspectionLineItemRequest"]:c1(),["ReturnSourceSystemRequest"]:c2(),["SharedCodec2793"]:c3(),["SharedCodec2794"]:c4(),["SharedCodec2795"]:c5(),["SharedCodec2812"]:c6(),["SharedCodec2813"]:c7(),["SharedCodec2814"]:c8(),["SharedCodec464"]:c9()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnInspectionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
