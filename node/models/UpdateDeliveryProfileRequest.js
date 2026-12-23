import { d9401 as c0, d9404 as c1, d9408 as c2 } from '../descriptors/data/426.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9409 as c3, d9410 as c4, d9411 as c5, d9412 as c6, d9413 as c7, d9414 as c8, d9415 as c9, d9416 as c10, d9417 as c11, d9418 as c12, d9419 as c13, d9420 as c14, d9421 as c15 } from '../descriptors/data/427.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8674 as c16 } from '../descriptors/data/385.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8793 as c17 } from '../descriptors/data/392.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9148 as c18 } from '../descriptors/data/412.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8344 as c19 } from '../descriptors/data/354.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8344 as d8344 } from '../descriptors/data/354.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8344;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryProfileConfigurationRequest"]:c0(),["DeliveryProfileOriginPolicyRequest"]:c1(),["SharedCodec1097"]:c2(),["SharedCodec1098"]:c3(),["SharedCodec1099"]:c4(),["SharedCodec1100"]:c5(),["SharedCodec1101"]:c6(),["SharedCodec1102"]:c7(),["SharedCodec1103"]:c8(),["SharedCodec1110"]:c9(),["SharedCodec1111"]:c10(),["SharedCodec1114"]:c11(),["SharedCodec1115"]:c12(),["SharedCodec1117"]:c13(),["SharedCodec1118"]:c14(),["SharedCodec1119"]:c15(),["SharedCodec3357"]:c16(),["SharedCodec3360"]:c17(),["SharedCodec3368"]:c18(),["UpdateDeliveryProfileRequest"]:c19()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateDeliveryProfileRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
