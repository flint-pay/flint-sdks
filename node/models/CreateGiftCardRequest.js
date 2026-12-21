import { d331 as c0 } from '../descriptors/data/17.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9771 as c1, d9759 as c21, d9760 as c22, d9761 as c23, d9762 as c24 } from '../descriptors/data/449.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8554 as c2 } from '../descriptors/data/376.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8680 as c3 } from '../descriptors/data/385.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9743 as c4, d9744 as c5, d9739 as c6, d9745 as c7, d9746 as c8, d9747 as c9, d9748 as c10, d9749 as c11, d9750 as c12, d9751 as c13, d9752 as c14, d9753 as c15, d9754 as c16, d9755 as c17, d9756 as c18, d9757 as c19, d9758 as c20, d9740 as c25, d9741 as c26, d9742 as c27 } from '../descriptors/data/448.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9808 as c28, d9809 as c29 } from '../descriptors/data/451.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d331 as d331 } from '../descriptors/data/17.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d331;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateGiftCardRequest"]:c0(),["GiftCardNotificationRecipient"]:c1(),["MoneyValue"]:c2(),["SharedCodec47"]:c3(),["SharedCodec478"]:c4(),["SharedCodec479"]:c5(),["SharedCodec480"]:c6(),["SharedCodec481"]:c7(),["SharedCodec482"]:c8(),["SharedCodec483"]:c9(),["SharedCodec484"]:c10(),["SharedCodec485"]:c11(),["SharedCodec486"]:c12(),["SharedCodec487"]:c13(),["SharedCodec488"]:c14(),["SharedCodec489"]:c15(),["SharedCodec490"]:c16(),["SharedCodec491"]:c17(),["SharedCodec492"]:c18(),["SharedCodec493"]:c19(),["SharedCodec494"]:c20(),["SharedCodec495"]:c21(),["SharedCodec496"]:c22(),["SharedCodec497"]:c23(),["SharedCodec498"]:c24(),["SharedCodec499"]:c25(),["SharedCodec500"]:c26(),["SharedCodec501"]:c27(),["SharedCodec505"]:c28(),["SharedCodec506"]:c29()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateGiftCardRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
