import { d8970 as c0, d8971 as c20 } from '../descriptors/data/406.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9439 as c1, d9440 as c2, d9441 as c8, d9442 as c12, d9436 as c13, d9443 as c15, d9444 as c16, d9445 as c17, d9446 as c18 } from '../descriptors/data/434.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8312 as c3, d8313 as c4, d8314 as c5, d8301 as c9 } from '../descriptors/data/369.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9410 as c6, d9412 as c7 } from '../descriptors/data/432.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8171 as c10 } from '../descriptors/data/359.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d8521 as c11 } from '../descriptors/data/382.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9350 as c14 } from '../descriptors/data/429.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9422 as c19 } from '../descriptors/data/433.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { d9412 as d9412 } from '../descriptors/data/432.js?sdk=1a04db2176c0dc3e9575cf8fe0574f9adc9b504bf74d10cc0a1998b9eb10cfaa';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9412;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DimensionsRequest"]:c0(),["GiftCardCustomAmountBoundsRequest"]:c1(),["GiftCardProductConfigurationRequest"]:c2(),["ImageInputFile"]:c3(),["ImageInputSourceURL"]:c4(),["ImageRequest"]:c5(),["ImportOpeningStockRequest"]:c6(),["ImportProductVariantRequest"]:c7(),["InventoryItemCreateRequest"]:c8(),["MetadataRequest"]:c9(),["MoneyValue"]:c10(),["PlatformFeeMoney"]:c11(),["ProductVariantSelectedOptionRequest"]:c12(),["QuantityPriceBreakRequest"]:c13(),["SharedCodec140"]:c14(),["SharedCodec1480"]:c15(),["SharedCodec1481"]:c16(),["SharedCodec1482"]:c17(),["SharedCodec1483"]:c18(),["SharedCodec1484"]:c19(),["WeightRequest"]:c20()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeImportProductVariantRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
