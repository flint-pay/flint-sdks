import { d9740 as c0, d9728 as c22, d9729 as c23, d9730 as c24, d9731 as c25 } from '../descriptors/data/448.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9789 as c1 } from '../descriptors/data/450.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9790 as c2, d9801 as c4, d9802 as c5 } from '../descriptors/data/451.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c3 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9712 as c6, d9713 as c7, d9714 as c8, d9715 as c9, d9716 as c10, d9717 as c11, d9718 as c12, d9719 as c13, d9720 as c14, d9721 as c15, d9722 as c16, d9723 as c17, d9724 as c18, d9725 as c19, d9726 as c20, d9727 as c21 } from '../descriptors/data/447.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9790 as d9790 } from '../descriptors/data/451.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9790;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["GiftCardNotificationRecipient"]:c0(),["ImportGiftCardFunding"]:c1(),["ImportGiftCardRequest"]:c2(),["MoneyValue"]:c3(),["SharedCodec1520"]:c4(),["SharedCodec1521"]:c5(),["SharedCodec460"]:c6(),["SharedCodec461"]:c7(),["SharedCodec463"]:c8(),["SharedCodec464"]:c9(),["SharedCodec465"]:c10(),["SharedCodec466"]:c11(),["SharedCodec467"]:c12(),["SharedCodec468"]:c13(),["SharedCodec469"]:c14(),["SharedCodec470"]:c15(),["SharedCodec471"]:c16(),["SharedCodec472"]:c17(),["SharedCodec473"]:c18(),["SharedCodec474"]:c19(),["SharedCodec475"]:c20(),["SharedCodec476"]:c21(),["SharedCodec477"]:c22(),["SharedCodec478"]:c23(),["SharedCodec479"]:c24(),["SharedCodec480"]:c25()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeImportGiftCardRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
