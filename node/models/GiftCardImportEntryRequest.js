import { d9783 as c0, d9787 as c2, d9789 as c3 } from '../descriptors/data/450.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9740 as c1, d9728 as c24, d9729 as c25, d9730 as c26, d9731 as c27 } from '../descriptors/data/448.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9790 as c4, d9801 as c6, d9802 as c7 } from '../descriptors/data/451.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c5 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9712 as c8, d9713 as c9, d9714 as c10, d9715 as c11, d9716 as c12, d9717 as c13, d9718 as c14, d9719 as c15, d9720 as c16, d9721 as c17, d9722 as c18, d9723 as c19, d9724 as c20, d9725 as c21, d9726 as c22, d9727 as c23 } from '../descriptors/data/447.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9783 as d9783 } from '../descriptors/data/450.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9783;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["GiftCardImportEntryRequest"]:c0(),["GiftCardNotificationRecipient"]:c1(),["ImportEntryRejection"]:c2(),["ImportGiftCardFunding"]:c3(),["ImportGiftCardRequest"]:c4(),["MoneyValue"]:c5(),["SharedCodec1520"]:c6(),["SharedCodec1521"]:c7(),["SharedCodec460"]:c8(),["SharedCodec461"]:c9(),["SharedCodec463"]:c10(),["SharedCodec464"]:c11(),["SharedCodec465"]:c12(),["SharedCodec466"]:c13(),["SharedCodec467"]:c14(),["SharedCodec468"]:c15(),["SharedCodec469"]:c16(),["SharedCodec470"]:c17(),["SharedCodec471"]:c18(),["SharedCodec472"]:c19(),["SharedCodec473"]:c20(),["SharedCodec474"]:c21(),["SharedCodec475"]:c22(),["SharedCodec476"]:c23(),["SharedCodec477"]:c24(),["SharedCodec478"]:c25(),["SharedCodec479"]:c26(),["SharedCodec480"]:c27()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeGiftCardImportEntryRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
