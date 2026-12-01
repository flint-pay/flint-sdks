import { d8185 as c0 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d1879 as c1 } from '../descriptors/data/94.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10970 as c2, d10972 as c3, d10974 as c4, d10976 as c5, d10981 as c6, d10982 as c7, d10983 as c8 } from '../descriptors/data/524.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10984 as c9, d10985 as c10, d10986 as c11, d10987 as c12, d10990 as c13, d10991 as c14, d10992 as c15, d10993 as c16 } from '../descriptors/data/525.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d1879 as d1879 } from '../descriptors/data/94.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1879;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["ReturnPolicyRevisionInputReturnable"]:c1(),["ReturnPolicyScopeRequest"]:c2(),["ReturnRestockingFeePolicyRequest"]:c3(),["ReturnShippingPolicyRequest"]:c4(),["ReturnWindowRequest"]:c5(),["SharedCodec2853"]:c6(),["SharedCodec2854"]:c7(),["SharedCodec2855"]:c8(),["SharedCodec2856"]:c9(),["SharedCodec2857"]:c10(),["SharedCodec2858"]:c11(),["SharedCodec2859"]:c12(),["SharedCodec2862"]:c13(),["SharedCodec2863"]:c14(),["SharedCodec2864"]:c15(),["SharedCodec2865"]:c16()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnPolicyRevisionInputReturnable(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
