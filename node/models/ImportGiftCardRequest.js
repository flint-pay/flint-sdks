import { d9777 as c0, d9765 as c22, d9766 as c23, d9767 as c24, d9768 as c25 } from '../descriptors/data/450.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9826 as c1 } from '../descriptors/data/452.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9827 as c2, d9838 as c4, d9839 as c5 } from '../descriptors/data/453.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c3 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9749 as c6, d9750 as c7, d9751 as c8, d9752 as c9, d9753 as c10, d9754 as c11, d9755 as c12, d9756 as c13, d9757 as c14, d9758 as c15, d9759 as c16, d9760 as c17, d9761 as c18, d9762 as c19, d9763 as c20, d9764 as c21 } from '../descriptors/data/449.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9827 as d9827 } from '../descriptors/data/453.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9827;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["GiftCardNotificationRecipient"]:c0(),["ImportGiftCardFunding"]:c1(),["ImportGiftCardRequest"]:c2(),["MoneyValue"]:c3(),["SharedCodec1539"]:c4(),["SharedCodec1540"]:c5(),["SharedCodec478"]:c6(),["SharedCodec479"]:c7(),["SharedCodec481"]:c8(),["SharedCodec482"]:c9(),["SharedCodec483"]:c10(),["SharedCodec484"]:c11(),["SharedCodec485"]:c12(),["SharedCodec486"]:c13(),["SharedCodec487"]:c14(),["SharedCodec488"]:c15(),["SharedCodec489"]:c16(),["SharedCodec490"]:c17(),["SharedCodec491"]:c18(),["SharedCodec492"]:c19(),["SharedCodec493"]:c20(),["SharedCodec494"]:c21(),["SharedCodec495"]:c22(),["SharedCodec496"]:c23(),["SharedCodec497"]:c24(),["SharedCodec498"]:c25()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeImportGiftCardRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
