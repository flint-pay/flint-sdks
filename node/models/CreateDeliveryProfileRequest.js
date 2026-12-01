import { d279 as c0 } from '../descriptors/data/14.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9019 as c1, d9022 as c2 } from '../descriptors/data/408.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8310 as c3 } from '../descriptors/data/369.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9026 as c4, d9027 as c5, d9028 as c6, d9029 as c7, d9030 as c8, d9031 as c9, d9032 as c10, d9033 as c11, d9034 as c12, d9035 as c13, d9036 as c14, d9037 as c15, d9038 as c16, d9039 as c17 } from '../descriptors/data/409.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d279 as d279 } from '../descriptors/data/14.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d279;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateDeliveryProfileRequest"]:c0(),["DeliveryProfileConfigurationRequest"]:c1(),["DeliveryProfileOriginPolicyRequest"]:c2(),["MetadataRequest"]:c3(),["SharedCodec1040"]:c4(),["SharedCodec1041"]:c5(),["SharedCodec1042"]:c6(),["SharedCodec1043"]:c7(),["SharedCodec1044"]:c8(),["SharedCodec1045"]:c9(),["SharedCodec1046"]:c10(),["SharedCodec1053"]:c11(),["SharedCodec1054"]:c12(),["SharedCodec1057"]:c13(),["SharedCodec1058"]:c14(),["SharedCodec1060"]:c15(),["SharedCodec1061"]:c16(),["SharedCodec1062"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateDeliveryProfileRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
