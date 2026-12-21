import { d325 as c0 } from '../descriptors/data/17.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8554 as c1 } from '../descriptors/data/376.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8680 as c2 } from '../descriptors/data/385.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9743 as c3, d9744 as c4, d9739 as c5, d9745 as c6, d9746 as c7, d9747 as c8, d9748 as c9, d9749 as c10, d9750 as c11, d9751 as c12, d9752 as c13, d9753 as c14, d9754 as c15, d9755 as c16, d9756 as c17, d9757 as c18, d9758 as c19, d9740 as c24, d9741 as c25, d9742 as c26 } from '../descriptors/data/448.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d9759 as c20, d9760 as c21, d9761 as c22, d9762 as c23 } from '../descriptors/data/449.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d325 as d325 } from '../descriptors/data/17.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d325;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateGiftCardLoadRequest"]:c0(),["MoneyValue"]:c1(),["SharedCodec47"]:c2(),["SharedCodec478"]:c3(),["SharedCodec479"]:c4(),["SharedCodec480"]:c5(),["SharedCodec481"]:c6(),["SharedCodec482"]:c7(),["SharedCodec483"]:c8(),["SharedCodec484"]:c9(),["SharedCodec485"]:c10(),["SharedCodec486"]:c11(),["SharedCodec487"]:c12(),["SharedCodec488"]:c13(),["SharedCodec489"]:c14(),["SharedCodec490"]:c15(),["SharedCodec491"]:c16(),["SharedCodec492"]:c17(),["SharedCodec493"]:c18(),["SharedCodec494"]:c19(),["SharedCodec495"]:c20(),["SharedCodec496"]:c21(),["SharedCodec497"]:c22(),["SharedCodec498"]:c23(),["SharedCodec499"]:c24(),["SharedCodec500"]:c25(),["SharedCodec501"]:c26()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateGiftCardLoadRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
