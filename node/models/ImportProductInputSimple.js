import { d9384 as c0, d9385 as c23 } from '../descriptors/data/426.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9860 as c1, d9861 as c2, d9862 as c9, d9863 as c13, d9857 as c14, d9864 as c15, d9865 as c16, d9866 as c17, d9867 as c18, d9868 as c21, d9869 as c22 } from '../descriptors/data/455.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8707 as c3, d8708 as c4, d8696 as c10 } from '../descriptors/data/387.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8709 as c5 } from '../descriptors/data/388.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9828 as c6, d9830 as c8 } from '../descriptors/data/453.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d991 as c7 } from '../descriptors/data/53.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c11 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8930 as c12 } from '../descriptors/data/401.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9842 as c19 } from '../descriptors/data/454.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9145 as c20 } from '../descriptors/data/413.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d991 as d991 } from '../descriptors/data/53.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d991;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DimensionsRequest"]:c0(),["GiftCardCustomAmountBoundsRequest"]:c1(),["GiftCardProductConfigurationRequest"]:c2(),["ImageInputFile"]:c3(),["ImageInputSourceURL"]:c4(),["ImageRequest"]:c5(),["ImportOpeningStockRequest"]:c6(),["ImportProductInputSimple"]:c7(),["ImportProductVariantRequest"]:c8(),["InventoryItemCreateRequest"]:c9(),["MetadataRequest"]:c10(),["MoneyValue"]:c11(),["PlatformFeeMoney"]:c12(),["ProductVariantSelectedOptionRequest"]:c13(),["QuantityPriceBreakRequest"]:c14(),["SharedCodec1543"]:c15(),["SharedCodec1544"]:c16(),["SharedCodec1545"]:c17(),["SharedCodec1546"]:c18(),["SharedCodec1547"]:c19(),["SharedCodec178"]:c20(),["SharedCodec605"]:c21(),["SharedCodec606"]:c22(),["WeightRequest"]:c23()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeImportProductInputSimple(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
