import { d9010 as c0, d9013 as c1 } from '../descriptors/data/408.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9017 as c2, d9018 as c3, d9019 as c4, d9020 as c5, d9021 as c6, d9022 as c7, d9023 as c8, d9024 as c9, d9025 as c10, d9026 as c11, d9027 as c12, d9028 as c13, d9029 as c14, d9030 as c15 } from '../descriptors/data/409.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9010 as d9010 } from '../descriptors/data/408.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9010;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryProfileConfigurationRequest"]:c0(),["DeliveryProfileOriginPolicyRequest"]:c1(),["SharedCodec1040"]:c2(),["SharedCodec1041"]:c3(),["SharedCodec1042"]:c4(),["SharedCodec1043"]:c5(),["SharedCodec1044"]:c6(),["SharedCodec1045"]:c7(),["SharedCodec1046"]:c8(),["SharedCodec1053"]:c9(),["SharedCodec1054"]:c10(),["SharedCodec1057"]:c11(),["SharedCodec1058"]:c12(),["SharedCodec1060"]:c13(),["SharedCodec1061"]:c14(),["SharedCodec1062"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryProfileConfigurationRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
