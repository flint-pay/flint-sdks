import { d9437 as c0, d9438 as c1, d9439 as c3, d9440 as c4, d9441 as c12, d9442 as c17, d9436 as c18, d9443 as c22, d9444 as c23, d9445 as c24, d9446 as c25, d9447 as c27, d9448 as c28, d9449 as c29 } from '../descriptors/data/434.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8970 as c2, d8971 as c30 } from '../descriptors/data/406.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8312 as c5, d8313 as c6, d8314 as c7, d8301 as c13 } from '../descriptors/data/369.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9406 as c8, d9410 as c9, d9411 as c10, d9412 as c11, d9413 as c16 } from '../descriptors/data/432.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8171 as c14 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8521 as c15 } from '../descriptors/data/382.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9350 as c19 } from '../descriptors/data/429.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9420 as c20, d9421 as c21, d9422 as c26 } from '../descriptors/data/433.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9413 as d9413 } from '../descriptors/data/432.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9413;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateProductOptionRequest"]:c0(),["CreateProductOptionValueRequest"]:c1(),["DimensionsRequest"]:c2(),["GiftCardCustomAmountBoundsRequest"]:c3(),["GiftCardProductConfigurationRequest"]:c4(),["ImageInputFile"]:c5(),["ImageInputSourceURL"]:c6(),["ImageRequest"]:c7(),["ImportEntryRejection"]:c8(),["ImportOpeningStockRequest"]:c9(),["ImportProductRequest"]:c10(),["ImportProductVariantRequest"]:c11(),["InventoryItemCreateRequest"]:c12(),["MetadataRequest"]:c13(),["MoneyValue"]:c14(),["PlatformFeeMoney"]:c15(),["ProductImportEntryRequest"]:c16(),["ProductVariantSelectedOptionRequest"]:c17(),["QuantityPriceBreakRequest"]:c18(),["SharedCodec140"]:c19(),["SharedCodec1478"]:c20(),["SharedCodec1479"]:c21(),["SharedCodec1480"]:c22(),["SharedCodec1481"]:c23(),["SharedCodec1482"]:c24(),["SharedCodec1483"]:c25(),["SharedCodec1484"]:c26(),["SharedCodec554"]:c27(),["SharedCodec555"]:c28(),["SharedCodec557"]:c29(),["WeightRequest"]:c30()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeProductImportEntryRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
