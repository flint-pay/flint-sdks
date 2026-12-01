import { d9297 as c0, d9298 as c4, d9300 as c8, d9299 as c14, d9295 as c15 } from '../descriptors/data/425.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8979 as c1, d8980 as c16 } from '../descriptors/data/406.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9250 as c2, d9252 as c5, d9253 as c6, d9254 as c7, d9255 as c10, d9256 as c11, d9257 as c12, d9258 as c13 } from '../descriptors/data/422.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d8310 as c3 } from '../descriptors/data/369.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9301 as c9 } from '../descriptors/data/426.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { d9250 as d9250 } from '../descriptors/data/422.js?sdk=8e67d31e97003655175dda6580ab1fb1cb8375d7ad90a356caa3afc6697b3761';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9250;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreatePackageItemRequest"]:c0(),["DimensionsRequest"]:c1(),["FulfillmentPackagingRequest"]:c2(),["MetadataRequest"]:c3(),["ReturnShipmentLineItemAllocationRequest"]:c4(),["SharedCodec1323"]:c5(),["SharedCodec1324"]:c6(),["SharedCodec1325"]:c7(),["SharedCodec1326"]:c8(),["SharedCodec1327"]:c9(),["SharedCodec1331"]:c10(),["SharedCodec1332"]:c11(),["SharedCodec2962"]:c12(),["SharedCodec2963"]:c13(),["SharedCodec528"]:c14(),["SinglePackageCreateRequest"]:c15(),["WeightRequest"]:c16()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeFulfillmentPackagingRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
