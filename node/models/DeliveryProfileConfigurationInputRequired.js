import { d695 as c0 } from '../descriptors/data/40.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9404 as c1, d9408 as c2 } from '../descriptors/data/426.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9409 as c3, d9412 as c4, d9413 as c5, d9414 as c6, d9417 as c7, d9418 as c8, d9419 as c9, d9420 as c10, d9421 as c11 } from '../descriptors/data/427.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d695 as d695 } from '../descriptors/data/40.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d695;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryProfileConfigurationInputRequired"]:c0(),["DeliveryProfileOriginPolicyRequest"]:c1(),["SharedCodec1095"]:c2(),["SharedCodec1096"]:c3(),["SharedCodec1099"]:c4(),["SharedCodec1100"]:c5(),["SharedCodec1101"]:c6(),["SharedCodec1112"]:c7(),["SharedCodec1113"]:c8(),["SharedCodec1115"]:c9(),["SharedCodec1116"]:c10(),["SharedCodec1117"]:c11()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeDeliveryProfileConfigurationInputRequired(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
