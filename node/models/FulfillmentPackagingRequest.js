import { d9635 as c0, d9636 as c4, d9638 as c8, d9639 as c9, d9637 as c14, d9633 as c15 } from '../descriptors/data/442.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9312 as c1, d9313 as c16 } from '../descriptors/data/422.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9588 as c2 } from '../descriptors/data/438.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8635 as c3 } from '../descriptors/data/383.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9590 as c5, d9591 as c6, d9592 as c7, d9593 as c10, d9594 as c11, d9595 as c12, d9596 as c13 } from '../descriptors/data/439.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d9588 as d9588 } from '../descriptors/data/438.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9588;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreatePackageItemRequest"]:c0(),["DimensionsRequest"]:c1(),["FulfillmentPackagingRequest"]:c2(),["MetadataRequest"]:c3(),["ReturnShipmentLineItemAllocationRequest"]:c4(),["SharedCodec1351"]:c5(),["SharedCodec1352"]:c6(),["SharedCodec1353"]:c7(),["SharedCodec1354"]:c8(),["SharedCodec1355"]:c9(),["SharedCodec1359"]:c10(),["SharedCodec1360"]:c11(),["SharedCodec3076"]:c12(),["SharedCodec3077"]:c13(),["SharedCodec552"]:c14(),["SinglePackageCreateRequest"]:c15(),["WeightRequest"]:c16()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeFulfillmentPackagingRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
