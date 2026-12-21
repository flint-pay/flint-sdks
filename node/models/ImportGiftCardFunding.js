import { d9819 as c0 } from '../descriptors/data/451.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8552 as c1 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9831 as c2, d9832 as c3 } from '../descriptors/data/452.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9742 as c4, d9743 as c5, d9744 as c6, d9745 as c7, d9746 as c8, d9747 as c9, d9748 as c10, d9749 as c11, d9750 as c12, d9751 as c13, d9752 as c14, d9753 as c15, d9754 as c16, d9755 as c17, d9756 as c18, d9757 as c19 } from '../descriptors/data/448.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9758 as c20, d9759 as c21, d9760 as c22, d9761 as c23 } from '../descriptors/data/449.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9819 as d9819 } from '../descriptors/data/451.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9819;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ImportGiftCardFunding"]:c0(),["MoneyValue"]:c1(),["SharedCodec1538"]:c2(),["SharedCodec1539"]:c3(),["SharedCodec478"]:c4(),["SharedCodec479"]:c5(),["SharedCodec481"]:c6(),["SharedCodec482"]:c7(),["SharedCodec483"]:c8(),["SharedCodec484"]:c9(),["SharedCodec485"]:c10(),["SharedCodec486"]:c11(),["SharedCodec487"]:c12(),["SharedCodec488"]:c13(),["SharedCodec489"]:c14(),["SharedCodec490"]:c15(),["SharedCodec491"]:c16(),["SharedCodec492"]:c17(),["SharedCodec493"]:c18(),["SharedCodec494"]:c19(),["SharedCodec495"]:c20(),["SharedCodec496"]:c21(),["SharedCodec497"]:c22(),["SharedCodec498"]:c23()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeImportGiftCardFunding(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
