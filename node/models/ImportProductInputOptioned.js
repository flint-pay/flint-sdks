import { d9852 as c0, d9853 as c1, d9854 as c3, d9855 as c4, d9856 as c11, d9857 as c15, d9851 as c16, d9858 as c17, d9859 as c18, d9860 as c19, d9861 as c20, d9864 as c23 } from '../descriptors/data/454.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9378 as c2, d9379 as c24 } from '../descriptors/data/425.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8701 as c5, d8702 as c6, d8690 as c12 } from '../descriptors/data/386.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8703 as c7 } from '../descriptors/data/387.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9822 as c8, d9824 as c10 } from '../descriptors/data/452.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d990 as c9 } from '../descriptors/data/53.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8554 as c13 } from '../descriptors/data/376.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8924 as c14 } from '../descriptors/data/400.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9836 as c21 } from '../descriptors/data/453.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9139 as c22 } from '../descriptors/data/412.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d990 as d990 } from '../descriptors/data/53.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d990;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateProductOptionRequest"]:c0(),["CreateProductOptionValueRequest"]:c1(),["DimensionsRequest"]:c2(),["GiftCardCustomAmountBoundsRequest"]:c3(),["GiftCardProductConfigurationRequest"]:c4(),["ImageInputFile"]:c5(),["ImageInputSourceURL"]:c6(),["ImageRequest"]:c7(),["ImportOpeningStockRequest"]:c8(),["ImportProductInputOptioned"]:c9(),["ImportProductVariantRequest"]:c10(),["InventoryItemCreateRequest"]:c11(),["MetadataRequest"]:c12(),["MoneyValue"]:c13(),["PlatformFeeMoney"]:c14(),["ProductVariantSelectedOptionRequest"]:c15(),["QuantityPriceBreakRequest"]:c16(),["SharedCodec1542"]:c17(),["SharedCodec1543"]:c18(),["SharedCodec1544"]:c19(),["SharedCodec1545"]:c20(),["SharedCodec1546"]:c21(),["SharedCodec178"]:c22(),["SharedCodec608"]:c23(),["WeightRequest"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeImportProductInputOptioned(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
