import { d8180 as c0 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10959 as c1, d10961 as c2, d10963 as c3, d10965 as c4, d10967 as c5, d10970 as c6, d10971 as c7, d10972 as c8, d10973 as c9, d10974 as c10 } from '../descriptors/data/523.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10975 as c11, d10976 as c12, d10977 as c13, d10978 as c14, d10979 as c15, d10980 as c16, d10981 as c17, d10982 as c18, d10983 as c19, d10984 as c20 } from '../descriptors/data/524.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10959 as d10959 } from '../descriptors/data/523.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d10959;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["ReturnPolicyRevisionRequest"]:c1(),["ReturnPolicyScopeRequest"]:c2(),["ReturnRestockingFeePolicyRequest"]:c3(),["ReturnShippingPolicyRequest"]:c4(),["ReturnWindowRequest"]:c5(),["SharedCodec2849"]:c6(),["SharedCodec2850"]:c7(),["SharedCodec2851"]:c8(),["SharedCodec2852"]:c9(),["SharedCodec2853"]:c10(),["SharedCodec2854"]:c11(),["SharedCodec2855"]:c12(),["SharedCodec2856"]:c13(),["SharedCodec2857"]:c14(),["SharedCodec2858"]:c15(),["SharedCodec2859"]:c16(),["SharedCodec2860"]:c17(),["SharedCodec2861"]:c18(),["SharedCodec2862"]:c19(),["SharedCodec2863"]:c20()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnPolicyRevisionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
