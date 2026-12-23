import { d9679 as c0, d9680 as c4, d9682 as c8, d9681 as c14, d9677 as c15 } from '../descriptors/data/443.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9361 as c1, d9362 as c16 } from '../descriptors/data/424.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9632 as c2, d9634 as c5, d9635 as c6, d9636 as c7, d9637 as c10, d9638 as c11, d9639 as c12, d9640 as c13 } from '../descriptors/data/440.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8673 as c3 } from '../descriptors/data/385.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9683 as c9 } from '../descriptors/data/444.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9632 as d9632 } from '../descriptors/data/440.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9632;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreatePackageItemRequest"]:c0(),["DimensionsRequest"]:c1(),["FulfillmentPackagingRequest"]:c2(),["MetadataRequest"]:c3(),["ReturnShipmentLineItemAllocationRequest"]:c4(),["SharedCodec1380"]:c5(),["SharedCodec1381"]:c6(),["SharedCodec1382"]:c7(),["SharedCodec1383"]:c8(),["SharedCodec1384"]:c9(),["SharedCodec1388"]:c10(),["SharedCodec1389"]:c11(),["SharedCodec3126"]:c12(),["SharedCodec3127"]:c13(),["SharedCodec579"]:c14(),["SinglePackageCreateRequest"]:c15(),["WeightRequest"]:c16()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeFulfillmentPackagingRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
