import { d9826 as c0 } from '../descriptors/data/452.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c1 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9838 as c2, d9839 as c3 } from '../descriptors/data/453.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9749 as c4, d9750 as c5, d9751 as c6, d9752 as c7, d9753 as c8, d9754 as c9, d9755 as c10, d9756 as c11, d9757 as c12, d9758 as c13, d9759 as c14, d9760 as c15, d9761 as c16, d9762 as c17, d9763 as c18, d9764 as c19 } from '../descriptors/data/449.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9765 as c20, d9766 as c21, d9767 as c22, d9768 as c23 } from '../descriptors/data/450.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d9826 as d9826 } from '../descriptors/data/452.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9826;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ImportGiftCardFunding"]:c0(),["MoneyValue"]:c1(),["SharedCodec1539"]:c2(),["SharedCodec1540"]:c3(),["SharedCodec478"]:c4(),["SharedCodec479"]:c5(),["SharedCodec481"]:c6(),["SharedCodec482"]:c7(),["SharedCodec483"]:c8(),["SharedCodec484"]:c9(),["SharedCodec485"]:c10(),["SharedCodec486"]:c11(),["SharedCodec487"]:c12(),["SharedCodec488"]:c13(),["SharedCodec489"]:c14(),["SharedCodec490"]:c15(),["SharedCodec491"]:c16(),["SharedCodec492"]:c17(),["SharedCodec493"]:c18(),["SharedCodec494"]:c19(),["SharedCodec495"]:c20(),["SharedCodec496"]:c21(),["SharedCodec497"]:c22(),["SharedCodec498"]:c23()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeImportGiftCardFunding(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
