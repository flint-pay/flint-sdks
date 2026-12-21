import { d405 as c0 } from '../descriptors/data/23.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9852 as c1, d9853 as c2, d9854 as c4, d9855 as c5, d9856 as c13, d9857 as c18, d9851 as c19, d9858 as c22, d9859 as c23, d9860 as c24, d9861 as c25, d9862 as c28, d9863 as c29, d9864 as c30 } from '../descriptors/data/454.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9378 as c3, d9379 as c31 } from '../descriptors/data/425.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8701 as c6, d8702 as c7, d8690 as c14 } from '../descriptors/data/386.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8703 as c8 } from '../descriptors/data/387.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9818 as c9 } from '../descriptors/data/451.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9822 as c10, d9823 as c11, d9824 as c12, d9825 as c17, d9834 as c20, d9835 as c21 } from '../descriptors/data/452.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8554 as c15 } from '../descriptors/data/376.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8924 as c16 } from '../descriptors/data/400.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9836 as c26 } from '../descriptors/data/453.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9139 as c27 } from '../descriptors/data/412.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d405 as d405 } from '../descriptors/data/23.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d405;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateProductImportEntriesRequest"]:c0(),["CreateProductOptionRequest"]:c1(),["CreateProductOptionValueRequest"]:c2(),["DimensionsRequest"]:c3(),["GiftCardCustomAmountBoundsRequest"]:c4(),["GiftCardProductConfigurationRequest"]:c5(),["ImageInputFile"]:c6(),["ImageInputSourceURL"]:c7(),["ImageRequest"]:c8(),["ImportEntryRejection"]:c9(),["ImportOpeningStockRequest"]:c10(),["ImportProductRequest"]:c11(),["ImportProductVariantRequest"]:c12(),["InventoryItemCreateRequest"]:c13(),["MetadataRequest"]:c14(),["MoneyValue"]:c15(),["PlatformFeeMoney"]:c16(),["ProductImportEntryRequest"]:c17(),["ProductVariantSelectedOptionRequest"]:c18(),["QuantityPriceBreakRequest"]:c19(),["SharedCodec1540"]:c20(),["SharedCodec1541"]:c21(),["SharedCodec1542"]:c22(),["SharedCodec1543"]:c23(),["SharedCodec1544"]:c24(),["SharedCodec1545"]:c25(),["SharedCodec1546"]:c26(),["SharedCodec178"]:c27(),["SharedCodec605"]:c28(),["SharedCodec606"]:c29(),["SharedCodec608"]:c30(),["WeightRequest"]:c31()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateProductImportEntriesRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
