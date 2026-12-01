import { d8180 as c0 } from '../descriptors/data/359.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d1877 as c1 } from '../descriptors/data/94.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10961 as c2, d10963 as c3, d10965 as c4, d10967 as c5, d10970 as c6, d10971 as c7, d10972 as c8, d10973 as c9 } from '../descriptors/data/523.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d10981 as c10, d10982 as c11, d10983 as c12, d10984 as c13 } from '../descriptors/data/524.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d1877 as d1877 } from '../descriptors/data/94.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1877;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["MoneyValue"]:c0(),["ReturnPolicyRevisionInputIneligible"]:c1(),["ReturnPolicyScopeRequest"]:c2(),["ReturnRestockingFeePolicyRequest"]:c3(),["ReturnShippingPolicyRequest"]:c4(),["ReturnWindowRequest"]:c5(),["SharedCodec2849"]:c6(),["SharedCodec2850"]:c7(),["SharedCodec2851"]:c8(),["SharedCodec2852"]:c9(),["SharedCodec2860"]:c10(),["SharedCodec2861"]:c11(),["SharedCodec2862"]:c12(),["SharedCodec2863"]:c13()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeReturnPolicyRevisionInputIneligible(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
