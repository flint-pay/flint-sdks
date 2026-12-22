import { d301 as c0 } from '../descriptors/data/15.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9401 as c1, d9404 as c2, d9408 as c4 } from '../descriptors/data/426.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8673 as c3 } from '../descriptors/data/385.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9409 as c5, d9410 as c6, d9411 as c7, d9412 as c8, d9413 as c9, d9414 as c10, d9415 as c11, d9416 as c12, d9417 as c13, d9418 as c14, d9419 as c15, d9420 as c16, d9421 as c17 } from '../descriptors/data/427.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d301 as d301 } from '../descriptors/data/15.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d301;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateDeliveryProfileRequest"]:c0(),["DeliveryProfileConfigurationRequest"]:c1(),["DeliveryProfileOriginPolicyRequest"]:c2(),["MetadataRequest"]:c3(),["SharedCodec1095"]:c4(),["SharedCodec1096"]:c5(),["SharedCodec1097"]:c6(),["SharedCodec1098"]:c7(),["SharedCodec1099"]:c8(),["SharedCodec1100"]:c9(),["SharedCodec1101"]:c10(),["SharedCodec1108"]:c11(),["SharedCodec1109"]:c12(),["SharedCodec1112"]:c13(),["SharedCodec1113"]:c14(),["SharedCodec1115"]:c15(),["SharedCodec1116"]:c16(),["SharedCodec1117"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateDeliveryProfileRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
