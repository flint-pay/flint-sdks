import { d666 as c0 } from '../descriptors/data/38.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9022 as c1 } from '../descriptors/data/408.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9026 as c2, d9027 as c3, d9030 as c4, d9031 as c5, d9032 as c6, d9035 as c7, d9036 as c8, d9037 as c9, d9038 as c10, d9039 as c11 } from '../descriptors/data/409.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d666 as d666 } from '../descriptors/data/38.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d666;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryProfileConfigurationInputRequired"]:c0(),["DeliveryProfileOriginPolicyRequest"]:c1(),["SharedCodec1040"]:c2(),["SharedCodec1041"]:c3(),["SharedCodec1044"]:c4(),["SharedCodec1045"]:c5(),["SharedCodec1046"]:c6(),["SharedCodec1057"]:c7(),["SharedCodec1058"]:c8(),["SharedCodec1060"]:c9(),["SharedCodec1061"]:c10(),["SharedCodec1062"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryProfileConfigurationInputRequired(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
