import { d395 as c0 } from '../descriptors/data/23.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8310 as c1 } from '../descriptors/data/369.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8180 as c2 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10959 as c3, d10961 as c4, d10963 as c5, d10965 as c6, d10967 as c7, d10970 as c8, d10971 as c9, d10972 as c10, d10973 as c11, d10974 as c12 } from '../descriptors/data/523.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10975 as c13, d10976 as c14, d10977 as c15, d10978 as c16, d10979 as c17, d10980 as c18, d10981 as c19, d10982 as c20, d10983 as c21, d10984 as c22 } from '../descriptors/data/524.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d395 as d395 } from '../descriptors/data/23.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d395;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateReturnPolicyRequest"]:c0(),["MetadataRequest"]:c1(),["MoneyValue"]:c2(),["ReturnPolicyRevisionRequest"]:c3(),["ReturnPolicyScopeRequest"]:c4(),["ReturnRestockingFeePolicyRequest"]:c5(),["ReturnShippingPolicyRequest"]:c6(),["ReturnWindowRequest"]:c7(),["SharedCodec2849"]:c8(),["SharedCodec2850"]:c9(),["SharedCodec2851"]:c10(),["SharedCodec2852"]:c11(),["SharedCodec2853"]:c12(),["SharedCodec2854"]:c13(),["SharedCodec2855"]:c14(),["SharedCodec2856"]:c15(),["SharedCodec2857"]:c16(),["SharedCodec2858"]:c17(),["SharedCodec2859"]:c18(),["SharedCodec2860"]:c19(),["SharedCodec2861"]:c20(),["SharedCodec2862"]:c21(),["SharedCodec2863"]:c22()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateReturnPolicyRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
