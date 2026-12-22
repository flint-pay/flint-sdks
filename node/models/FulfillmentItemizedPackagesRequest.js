import { d9681 as c0, d9682 as c4, d9684 as c8, d9685 as c9, d9683 as c12, d9679 as c13 } from '../descriptors/data/444.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9361 as c1, d9362 as c14 } from '../descriptors/data/424.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d870 as c2 } from '../descriptors/data/47.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8673 as c3 } from '../descriptors/data/385.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9636 as c5, d9637 as c6, d9638 as c7, d9641 as c10, d9642 as c11 } from '../descriptors/data/441.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d870 as d870 } from '../descriptors/data/47.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d870;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreatePackageItemRequest"]:c0(),["DimensionsRequest"]:c1(),["FulfillmentItemizedPackagesRequest"]:c2(),["MetadataRequest"]:c3(),["ReturnShipmentLineItemAllocationRequest"]:c4(),["SharedCodec1378"]:c5(),["SharedCodec1379"]:c6(),["SharedCodec1380"]:c7(),["SharedCodec1381"]:c8(),["SharedCodec1382"]:c9(),["SharedCodec3127"]:c10(),["SharedCodec3128"]:c11(),["SharedCodec577"]:c12(),["SinglePackageCreateRequest"]:c13(),["WeightRequest"]:c14()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeFulfillmentItemizedPackagesRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
