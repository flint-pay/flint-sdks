import { d9860 as c0, d9861 as c1, d9862 as c5, d9863 as c9, d9857 as c10, d9864 as c11, d9865 as c12, d9866 as c13, d9867 as c14 } from '../descriptors/data/455.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8707 as c2, d8708 as c3, d8696 as c6, d8698 as c16, d8699 as c17, d8697 as c18 } from '../descriptors/data/387.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8709 as c4, d8721 as c19 } from '../descriptors/data/388.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c7 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8930 as c8 } from '../descriptors/data/401.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9145 as c15 } from '../descriptors/data/413.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d10951 as c20, d10952 as c21, d10953 as c22, d10954 as c23 } from '../descriptors/data/518.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8406 as c24 } from '../descriptors/data/358.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8406 as d8406 } from '../descriptors/data/358.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8406;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["GiftCardCustomAmountBoundsRequest"]:c0(),["GiftCardProductConfigurationRequest"]:c1(),["ImageInputFile"]:c2(),["ImageInputSourceURL"]:c3(),["ImageRequest"]:c4(),["InventoryItemCreateRequest"]:c5(),["MetadataRequest"]:c6(),["MoneyValue"]:c7(),["PlatformFeeMoney"]:c8(),["ProductVariantSelectedOptionRequest"]:c9(),["QuantityPriceBreakRequest"]:c10(),["SharedCodec1543"]:c11(),["SharedCodec1544"]:c12(),["SharedCodec1545"]:c13(),["SharedCodec1546"]:c14(),["SharedCodec178"]:c15(),["SharedCodec3357"]:c16(),["SharedCodec3358"]:c17(),["SharedCodec3359"]:c18(),["SharedCodec3361"]:c19(),["SharedCodec3433"]:c20(),["SharedCodec3434"]:c21(),["SharedCodec3435"]:c22(),["SharedCodec3436"]:c23(),["UpdateProductVariantRequest"]:c24()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateProductVariantRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
