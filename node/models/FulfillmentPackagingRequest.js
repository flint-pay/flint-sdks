import { d9670 as c0, d9671 as c4, d9673 as c8, d9674 as c9, d9672 as c14, d9668 as c15 } from '../descriptors/data/444.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9347 as c1, d9348 as c16 } from '../descriptors/data/424.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9623 as c2 } from '../descriptors/data/440.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8660 as c3 } from '../descriptors/data/385.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9625 as c5, d9626 as c6, d9627 as c7, d9628 as c10, d9629 as c11, d9630 as c12, d9631 as c13 } from '../descriptors/data/441.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9623 as d9623 } from '../descriptors/data/440.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9623;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreatePackageItemRequest"]:c0(),["DimensionsRequest"]:c1(),["FulfillmentPackagingRequest"]:c2(),["MetadataRequest"]:c3(),["ReturnShipmentLineItemAllocationRequest"]:c4(),["SharedCodec1363"]:c5(),["SharedCodec1364"]:c6(),["SharedCodec1365"]:c7(),["SharedCodec1366"]:c8(),["SharedCodec1367"]:c9(),["SharedCodec1371"]:c10(),["SharedCodec1372"]:c11(),["SharedCodec3095"]:c12(),["SharedCodec3096"]:c13(),["SharedCodec561"]:c14(),["SinglePackageCreateRequest"]:c15(),["WeightRequest"]:c16()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeFulfillmentPackagingRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
