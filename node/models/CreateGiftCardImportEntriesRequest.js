import { d316 as c0 } from '../descriptors/data/16.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9783 as c1, d9787 as c3, d9789 as c4 } from '../descriptors/data/450.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9740 as c2, d9728 as c25, d9729 as c26, d9730 as c27, d9731 as c28 } from '../descriptors/data/448.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9790 as c5, d9801 as c7, d9802 as c8 } from '../descriptors/data/451.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c6 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9712 as c9, d9713 as c10, d9714 as c11, d9715 as c12, d9716 as c13, d9717 as c14, d9718 as c15, d9719 as c16, d9720 as c17, d9721 as c18, d9722 as c19, d9723 as c20, d9724 as c21, d9725 as c22, d9726 as c23, d9727 as c24 } from '../descriptors/data/447.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d316 as d316 } from '../descriptors/data/16.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d316;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateGiftCardImportEntriesRequest"]:c0(),["GiftCardImportEntryRequest"]:c1(),["GiftCardNotificationRecipient"]:c2(),["ImportEntryRejection"]:c3(),["ImportGiftCardFunding"]:c4(),["ImportGiftCardRequest"]:c5(),["MoneyValue"]:c6(),["SharedCodec1520"]:c7(),["SharedCodec1521"]:c8(),["SharedCodec460"]:c9(),["SharedCodec461"]:c10(),["SharedCodec463"]:c11(),["SharedCodec464"]:c12(),["SharedCodec465"]:c13(),["SharedCodec466"]:c14(),["SharedCodec467"]:c15(),["SharedCodec468"]:c16(),["SharedCodec469"]:c17(),["SharedCodec470"]:c18(),["SharedCodec471"]:c19(),["SharedCodec472"]:c20(),["SharedCodec473"]:c21(),["SharedCodec474"]:c22(),["SharedCodec475"]:c23(),["SharedCodec476"]:c24(),["SharedCodec477"]:c25(),["SharedCodec478"]:c26(),["SharedCodec479"]:c27(),["SharedCodec480"]:c28()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateGiftCardImportEntriesRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
