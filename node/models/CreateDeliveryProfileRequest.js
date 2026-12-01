import { d279 as c0 } from '../descriptors/data/14.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9010 as c1, d9013 as c2 } from '../descriptors/data/408.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8301 as c3 } from '../descriptors/data/369.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9017 as c4, d9018 as c5, d9019 as c6, d9020 as c7, d9021 as c8, d9022 as c9, d9023 as c10, d9024 as c11, d9025 as c12, d9026 as c13, d9027 as c14, d9028 as c15, d9029 as c16, d9030 as c17 } from '../descriptors/data/409.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d279 as d279 } from '../descriptors/data/14.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d279;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateDeliveryProfileRequest"]:c0(),["DeliveryProfileConfigurationRequest"]:c1(),["DeliveryProfileOriginPolicyRequest"]:c2(),["MetadataRequest"]:c3(),["SharedCodec1040"]:c4(),["SharedCodec1041"]:c5(),["SharedCodec1042"]:c6(),["SharedCodec1043"]:c7(),["SharedCodec1044"]:c8(),["SharedCodec1045"]:c9(),["SharedCodec1046"]:c10(),["SharedCodec1053"]:c11(),["SharedCodec1054"]:c12(),["SharedCodec1057"]:c13(),["SharedCodec1058"]:c14(),["SharedCodec1060"]:c15(),["SharedCodec1061"]:c16(),["SharedCodec1062"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateDeliveryProfileRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
