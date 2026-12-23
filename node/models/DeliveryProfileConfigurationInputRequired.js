import { d695 as c0 } from '../descriptors/data/40.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9404 as c1, d9408 as c2 } from '../descriptors/data/426.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9409 as c3, d9412 as c4, d9413 as c5, d9414 as c6, d9417 as c7, d9418 as c8, d9419 as c9, d9420 as c10, d9421 as c11 } from '../descriptors/data/427.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d695 as d695 } from '../descriptors/data/40.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d695;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryProfileConfigurationInputRequired"]:c0(),["DeliveryProfileOriginPolicyRequest"]:c1(),["SharedCodec1097"]:c2(),["SharedCodec1098"]:c3(),["SharedCodec1101"]:c4(),["SharedCodec1102"]:c5(),["SharedCodec1103"]:c6(),["SharedCodec1114"]:c7(),["SharedCodec1115"]:c8(),["SharedCodec1117"]:c9(),["SharedCodec1118"]:c10(),["SharedCodec1119"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryProfileConfigurationInputRequired(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
