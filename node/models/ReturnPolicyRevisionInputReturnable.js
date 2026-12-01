import { d8180 as c0 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d1878 as c1 } from '../descriptors/data/94.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10961 as c2, d10963 as c3, d10965 as c4, d10967 as c5, d10972 as c6, d10973 as c7, d10974 as c8 } from '../descriptors/data/523.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10975 as c9, d10976 as c10, d10977 as c11, d10978 as c12, d10981 as c13, d10982 as c14, d10983 as c15, d10984 as c16 } from '../descriptors/data/524.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d1878 as d1878 } from '../descriptors/data/94.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1878;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["ReturnPolicyRevisionInputReturnable"]:c1(),["ReturnPolicyScopeRequest"]:c2(),["ReturnRestockingFeePolicyRequest"]:c3(),["ReturnShippingPolicyRequest"]:c4(),["ReturnWindowRequest"]:c5(),["SharedCodec2851"]:c6(),["SharedCodec2852"]:c7(),["SharedCodec2853"]:c8(),["SharedCodec2854"]:c9(),["SharedCodec2855"]:c10(),["SharedCodec2856"]:c11(),["SharedCodec2857"]:c12(),["SharedCodec2860"]:c13(),["SharedCodec2861"]:c14(),["SharedCodec2862"]:c15(),["SharedCodec2863"]:c16()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnPolicyRevisionInputReturnable(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
