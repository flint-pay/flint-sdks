import { d9708 as c0, d9709 as c4, d9711 as c8, d9712 as c9, d9710 as c14, d9706 as c15 } from '../descriptors/data/446.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9384 as c1, d9385 as c16 } from '../descriptors/data/426.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9661 as c2 } from '../descriptors/data/442.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8696 as c3 } from '../descriptors/data/387.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9663 as c5, d9664 as c6, d9665 as c7, d9666 as c10, d9667 as c11, d9668 as c12, d9669 as c13 } from '../descriptors/data/443.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9661 as d9661 } from '../descriptors/data/442.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9661;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreatePackageItemRequest"]:c0(),["DimensionsRequest"]:c1(),["FulfillmentPackagingRequest"]:c2(),["MetadataRequest"]:c3(),["ReturnShipmentLineItemAllocationRequest"]:c4(),["SharedCodec1382"]:c5(),["SharedCodec1383"]:c6(),["SharedCodec1384"]:c7(),["SharedCodec1385"]:c8(),["SharedCodec1386"]:c9(),["SharedCodec1390"]:c10(),["SharedCodec1391"]:c11(),["SharedCodec3128"]:c12(),["SharedCodec3129"]:c13(),["SharedCodec579"]:c14(),["SinglePackageCreateRequest"]:c15(),["WeightRequest"]:c16()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeFulfillmentPackagingRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
