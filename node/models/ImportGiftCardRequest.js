import { d9771 as c0, d9759 as c22, d9760 as c23, d9761 as c24, d9762 as c25 } from '../descriptors/data/449.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9820 as c1 } from '../descriptors/data/451.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9821 as c2, d9832 as c4, d9833 as c5 } from '../descriptors/data/452.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8554 as c3 } from '../descriptors/data/376.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9743 as c6, d9744 as c7, d9745 as c8, d9746 as c9, d9747 as c10, d9748 as c11, d9749 as c12, d9750 as c13, d9751 as c14, d9752 as c15, d9753 as c16, d9754 as c17, d9755 as c18, d9756 as c19, d9757 as c20, d9758 as c21 } from '../descriptors/data/448.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9821 as d9821 } from '../descriptors/data/452.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9821;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["GiftCardNotificationRecipient"]:c0(),["ImportGiftCardFunding"]:c1(),["ImportGiftCardRequest"]:c2(),["MoneyValue"]:c3(),["SharedCodec1538"]:c4(),["SharedCodec1539"]:c5(),["SharedCodec478"]:c6(),["SharedCodec479"]:c7(),["SharedCodec481"]:c8(),["SharedCodec482"]:c9(),["SharedCodec483"]:c10(),["SharedCodec484"]:c11(),["SharedCodec485"]:c12(),["SharedCodec486"]:c13(),["SharedCodec487"]:c14(),["SharedCodec488"]:c15(),["SharedCodec489"]:c16(),["SharedCodec490"]:c17(),["SharedCodec491"]:c18(),["SharedCodec492"]:c19(),["SharedCodec493"]:c20(),["SharedCodec494"]:c21(),["SharedCodec495"]:c22(),["SharedCodec496"]:c23(),["SharedCodec497"]:c24(),["SharedCodec498"]:c25()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeImportGiftCardRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
