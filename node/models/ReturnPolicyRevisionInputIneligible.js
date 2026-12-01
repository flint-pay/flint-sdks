import { d8185 as c0 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d1878 as c1 } from '../descriptors/data/94.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10970 as c2, d10972 as c3, d10974 as c4, d10976 as c5, d10979 as c6, d10980 as c7, d10981 as c8, d10982 as c9 } from '../descriptors/data/524.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10990 as c10, d10991 as c11, d10992 as c12, d10993 as c13 } from '../descriptors/data/525.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d1878 as d1878 } from '../descriptors/data/94.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1878;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["ReturnPolicyRevisionInputIneligible"]:c1(),["ReturnPolicyScopeRequest"]:c2(),["ReturnRestockingFeePolicyRequest"]:c3(),["ReturnShippingPolicyRequest"]:c4(),["ReturnWindowRequest"]:c5(),["SharedCodec2851"]:c6(),["SharedCodec2852"]:c7(),["SharedCodec2853"]:c8(),["SharedCodec2854"]:c9(),["SharedCodec2862"]:c10(),["SharedCodec2863"]:c11(),["SharedCodec2864"]:c12(),["SharedCodec2865"]:c13()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnPolicyRevisionInputIneligible(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
