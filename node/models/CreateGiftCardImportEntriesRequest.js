import { d324 as c0 } from '../descriptors/data/16.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9820 as c1, d9824 as c3, d9826 as c4 } from '../descriptors/data/452.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9777 as c2, d9765 as c25, d9766 as c26, d9767 as c27, d9768 as c28 } from '../descriptors/data/450.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9827 as c5, d9838 as c7, d9839 as c8 } from '../descriptors/data/453.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c6 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9749 as c9, d9750 as c10, d9751 as c11, d9752 as c12, d9753 as c13, d9754 as c14, d9755 as c15, d9756 as c16, d9757 as c17, d9758 as c18, d9759 as c19, d9760 as c20, d9761 as c21, d9762 as c22, d9763 as c23, d9764 as c24 } from '../descriptors/data/449.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d324 as d324 } from '../descriptors/data/16.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d324;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateGiftCardImportEntriesRequest"]:c0(),["GiftCardImportEntryRequest"]:c1(),["GiftCardNotificationRecipient"]:c2(),["ImportEntryRejection"]:c3(),["ImportGiftCardFunding"]:c4(),["ImportGiftCardRequest"]:c5(),["MoneyValue"]:c6(),["SharedCodec1539"]:c7(),["SharedCodec1540"]:c8(),["SharedCodec478"]:c9(),["SharedCodec479"]:c10(),["SharedCodec481"]:c11(),["SharedCodec482"]:c12(),["SharedCodec483"]:c13(),["SharedCodec484"]:c14(),["SharedCodec485"]:c15(),["SharedCodec486"]:c16(),["SharedCodec487"]:c17(),["SharedCodec488"]:c18(),["SharedCodec489"]:c19(),["SharedCodec490"]:c20(),["SharedCodec491"]:c21(),["SharedCodec492"]:c22(),["SharedCodec493"]:c23(),["SharedCodec494"]:c24(),["SharedCodec495"]:c25(),["SharedCodec496"]:c26(),["SharedCodec497"]:c27(),["SharedCodec498"]:c28()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateGiftCardImportEntriesRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
