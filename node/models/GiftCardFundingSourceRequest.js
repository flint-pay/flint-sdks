import { d928 as c0 } from '../descriptors/data/51.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9745 as c1, d9746 as c2, d9747 as c3, d9748 as c4, d9749 as c5, d9750 as c6, d9751 as c7, d9752 as c8, d9753 as c9, d9754 as c10, d9755 as c11, d9756 as c12, d9757 as c13 } from '../descriptors/data/448.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9758 as c14, d9759 as c15, d9760 as c16, d9761 as c17 } from '../descriptors/data/449.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d928 as d928 } from '../descriptors/data/51.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d928;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["GiftCardFundingSourceRequest"]:c0(),["SharedCodec482"]:c1(),["SharedCodec483"]:c2(),["SharedCodec484"]:c3(),["SharedCodec485"]:c4(),["SharedCodec486"]:c5(),["SharedCodec487"]:c6(),["SharedCodec488"]:c7(),["SharedCodec489"]:c8(),["SharedCodec490"]:c9(),["SharedCodec491"]:c10(),["SharedCodec492"]:c11(),["SharedCodec493"]:c12(),["SharedCodec494"]:c13(),["SharedCodec495"]:c14(),["SharedCodec496"]:c15(),["SharedCodec497"]:c16(),["SharedCodec498"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeGiftCardFundingSourceRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
