import { d8185 as c0 } from '../descriptors/data/359.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10968 as c1, d10970 as c2, d10972 as c3, d10974 as c4, d10976 as c5, d10979 as c6, d10980 as c7, d10981 as c8, d10982 as c9, d10983 as c10 } from '../descriptors/data/524.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10984 as c11, d10985 as c12, d10986 as c13, d10987 as c14, d10988 as c15, d10989 as c16, d10990 as c17, d10991 as c18, d10992 as c19, d10993 as c20 } from '../descriptors/data/525.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { d10968 as d10968 } from '../descriptors/data/524.js?sdk=f47eab873dc35a2bcd2e384eb5054b0a47a80db0745757dbaad0a1270b2e1645';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10968;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["ReturnPolicyRevisionRequest"]:c1(),["ReturnPolicyScopeRequest"]:c2(),["ReturnRestockingFeePolicyRequest"]:c3(),["ReturnShippingPolicyRequest"]:c4(),["ReturnWindowRequest"]:c5(),["SharedCodec2851"]:c6(),["SharedCodec2852"]:c7(),["SharedCodec2853"]:c8(),["SharedCodec2854"]:c9(),["SharedCodec2855"]:c10(),["SharedCodec2856"]:c11(),["SharedCodec2857"]:c12(),["SharedCodec2858"]:c13(),["SharedCodec2859"]:c14(),["SharedCodec2860"]:c15(),["SharedCodec2861"]:c16(),["SharedCodec2862"]:c17(),["SharedCodec2863"]:c18(),["SharedCodec2864"]:c19(),["SharedCodec2865"]:c20()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnPolicyRevisionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
