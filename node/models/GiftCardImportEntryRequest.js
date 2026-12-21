import { d9813 as c0, d9817 as c2, d9819 as c3 } from '../descriptors/data/451.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9770 as c1, d9758 as c24, d9759 as c25, d9760 as c26, d9761 as c27 } from '../descriptors/data/449.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9820 as c4, d9831 as c6, d9832 as c7 } from '../descriptors/data/452.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8552 as c5 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9742 as c8, d9743 as c9, d9744 as c10, d9745 as c11, d9746 as c12, d9747 as c13, d9748 as c14, d9749 as c15, d9750 as c16, d9751 as c17, d9752 as c18, d9753 as c19, d9754 as c20, d9755 as c21, d9756 as c22, d9757 as c23 } from '../descriptors/data/448.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d9813 as d9813 } from '../descriptors/data/451.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9813;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["GiftCardImportEntryRequest"]:c0(),["GiftCardNotificationRecipient"]:c1(),["ImportEntryRejection"]:c2(),["ImportGiftCardFunding"]:c3(),["ImportGiftCardRequest"]:c4(),["MoneyValue"]:c5(),["SharedCodec1538"]:c6(),["SharedCodec1539"]:c7(),["SharedCodec478"]:c8(),["SharedCodec479"]:c9(),["SharedCodec481"]:c10(),["SharedCodec482"]:c11(),["SharedCodec483"]:c12(),["SharedCodec484"]:c13(),["SharedCodec485"]:c14(),["SharedCodec486"]:c15(),["SharedCodec487"]:c16(),["SharedCodec488"]:c17(),["SharedCodec489"]:c18(),["SharedCodec490"]:c19(),["SharedCodec491"]:c20(),["SharedCodec492"]:c21(),["SharedCodec493"]:c22(),["SharedCodec494"]:c23(),["SharedCodec495"]:c24(),["SharedCodec496"]:c25(),["SharedCodec497"]:c26(),["SharedCodec498"]:c27()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeGiftCardImportEntryRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
