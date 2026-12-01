import { d376 as c0 } from '../descriptors/data/21.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9437 as c1, d9438 as c2, d9439 as c4, d9440 as c5, d9441 as c13, d9442 as c18, d9436 as c19, d9443 as c23, d9444 as c24, d9445 as c25, d9446 as c26, d9447 as c28, d9448 as c29, d9449 as c30 } from '../descriptors/data/434.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8970 as c3, d8971 as c31 } from '../descriptors/data/406.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8312 as c6, d8313 as c7, d8314 as c8, d8301 as c14 } from '../descriptors/data/369.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9406 as c9, d9410 as c10, d9411 as c11, d9412 as c12, d9413 as c17 } from '../descriptors/data/432.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8171 as c15 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8521 as c16 } from '../descriptors/data/382.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9350 as c20 } from '../descriptors/data/429.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9420 as c21, d9421 as c22, d9422 as c27 } from '../descriptors/data/433.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d376 as d376 } from '../descriptors/data/21.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d376;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateProductImportEntriesRequest"]:c0(),["CreateProductOptionRequest"]:c1(),["CreateProductOptionValueRequest"]:c2(),["DimensionsRequest"]:c3(),["GiftCardCustomAmountBoundsRequest"]:c4(),["GiftCardProductConfigurationRequest"]:c5(),["ImageInputFile"]:c6(),["ImageInputSourceURL"]:c7(),["ImageRequest"]:c8(),["ImportEntryRejection"]:c9(),["ImportOpeningStockRequest"]:c10(),["ImportProductRequest"]:c11(),["ImportProductVariantRequest"]:c12(),["InventoryItemCreateRequest"]:c13(),["MetadataRequest"]:c14(),["MoneyValue"]:c15(),["PlatformFeeMoney"]:c16(),["ProductImportEntryRequest"]:c17(),["ProductVariantSelectedOptionRequest"]:c18(),["QuantityPriceBreakRequest"]:c19(),["SharedCodec140"]:c20(),["SharedCodec1478"]:c21(),["SharedCodec1479"]:c22(),["SharedCodec1480"]:c23(),["SharedCodec1481"]:c24(),["SharedCodec1482"]:c25(),["SharedCodec1483"]:c26(),["SharedCodec1484"]:c27(),["SharedCodec554"]:c28(),["SharedCodec555"]:c29(),["SharedCodec557"]:c30(),["WeightRequest"]:c31()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateProductImportEntriesRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
