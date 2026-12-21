import { d9702 as c0, d9703 as c4, d9705 as c8, d9706 as c9, d9704 as c14, d9700 as c15 } from '../descriptors/data/445.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9378 as c1, d9379 as c16 } from '../descriptors/data/425.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9655 as c2 } from '../descriptors/data/441.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8690 as c3 } from '../descriptors/data/386.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9657 as c5, d9658 as c6, d9659 as c7, d9660 as c10, d9661 as c11, d9662 as c12, d9663 as c13 } from '../descriptors/data/442.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9655 as d9655 } from '../descriptors/data/441.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9655;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreatePackageItemRequest"]:c0(),["DimensionsRequest"]:c1(),["FulfillmentPackagingRequest"]:c2(),["MetadataRequest"]:c3(),["ReturnShipmentLineItemAllocationRequest"]:c4(),["SharedCodec1382"]:c5(),["SharedCodec1383"]:c6(),["SharedCodec1384"]:c7(),["SharedCodec1385"]:c8(),["SharedCodec1386"]:c9(),["SharedCodec1390"]:c10(),["SharedCodec1391"]:c11(),["SharedCodec3128"]:c12(),["SharedCodec3129"]:c13(),["SharedCodec579"]:c14(),["SinglePackageCreateRequest"]:c15(),["WeightRequest"]:c16()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeFulfillmentPackagingRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
