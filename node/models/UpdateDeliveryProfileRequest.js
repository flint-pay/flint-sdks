import { d9416 as c0, d9419 as c1 } from '../descriptors/data/427.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9423 as c2, d9424 as c3, d9425 as c4, d9426 as c5, d9427 as c6, d9428 as c7, d9429 as c8, d9430 as c9, d9431 as c10, d9432 as c11, d9433 as c12, d9434 as c13, d9435 as c14, d9436 as c15 } from '../descriptors/data/428.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8689 as c16 } from '../descriptors/data/386.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8808 as c17 } from '../descriptors/data/393.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9163 as c18 } from '../descriptors/data/413.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8361 as c19 } from '../descriptors/data/354.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8361 as d8361 } from '../descriptors/data/354.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8361;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryProfileConfigurationRequest"]:c0(),["DeliveryProfileOriginPolicyRequest"]:c1(),["SharedCodec1097"]:c2(),["SharedCodec1098"]:c3(),["SharedCodec1099"]:c4(),["SharedCodec1100"]:c5(),["SharedCodec1101"]:c6(),["SharedCodec1102"]:c7(),["SharedCodec1103"]:c8(),["SharedCodec1110"]:c9(),["SharedCodec1111"]:c10(),["SharedCodec1114"]:c11(),["SharedCodec1115"]:c12(),["SharedCodec1117"]:c13(),["SharedCodec1118"]:c14(),["SharedCodec1119"]:c15(),["SharedCodec3361"]:c16(),["SharedCodec3364"]:c17(),["SharedCodec3372"]:c18(),["UpdateDeliveryProfileRequest"]:c19()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateDeliveryProfileRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
