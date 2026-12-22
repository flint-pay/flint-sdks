import { d9681 as c0, d9682 as c4, d9684 as c8, d9685 as c9, d9683 as c14, d9679 as c15 } from '../descriptors/data/444.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9361 as c1, d9362 as c16 } from '../descriptors/data/424.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9634 as c2 } from '../descriptors/data/440.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8673 as c3 } from '../descriptors/data/385.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9636 as c5, d9637 as c6, d9638 as c7, d9639 as c10, d9640 as c11, d9641 as c12, d9642 as c13 } from '../descriptors/data/441.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9634 as d9634 } from '../descriptors/data/440.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9634;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreatePackageItemRequest"]:c0(),["DimensionsRequest"]:c1(),["FulfillmentPackagingRequest"]:c2(),["MetadataRequest"]:c3(),["ReturnShipmentLineItemAllocationRequest"]:c4(),["SharedCodec1378"]:c5(),["SharedCodec1379"]:c6(),["SharedCodec1380"]:c7(),["SharedCodec1381"]:c8(),["SharedCodec1382"]:c9(),["SharedCodec1386"]:c10(),["SharedCodec1387"]:c11(),["SharedCodec3127"]:c12(),["SharedCodec3128"]:c13(),["SharedCodec577"]:c14(),["SinglePackageCreateRequest"]:c15(),["WeightRequest"]:c16()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeFulfillmentPackagingRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
