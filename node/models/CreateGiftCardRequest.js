import { d323 as c0 } from '../descriptors/data/17.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9740 as c1, d9728 as c21, d9729 as c22, d9730 as c23, d9731 as c24 } from '../descriptors/data/448.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c2 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9693 as c3 } from '../descriptors/data/445.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9712 as c4, d9713 as c5, d9708 as c6, d9714 as c7, d9715 as c8, d9716 as c9, d9717 as c10, d9718 as c11, d9719 as c12, d9720 as c13, d9721 as c14, d9722 as c15, d9723 as c16, d9724 as c17, d9725 as c18, d9726 as c19, d9727 as c20, d9709 as c25, d9710 as c26, d9711 as c27 } from '../descriptors/data/447.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9777 as c28, d9778 as c29 } from '../descriptors/data/450.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d323 as d323 } from '../descriptors/data/17.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d323;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateGiftCardRequest"]:c0(),["GiftCardNotificationRecipient"]:c1(),["MoneyValue"]:c2(),["SharedCodec229"]:c3(),["SharedCodec460"]:c4(),["SharedCodec461"]:c5(),["SharedCodec462"]:c6(),["SharedCodec463"]:c7(),["SharedCodec464"]:c8(),["SharedCodec465"]:c9(),["SharedCodec466"]:c10(),["SharedCodec467"]:c11(),["SharedCodec468"]:c12(),["SharedCodec469"]:c13(),["SharedCodec470"]:c14(),["SharedCodec471"]:c15(),["SharedCodec472"]:c16(),["SharedCodec473"]:c17(),["SharedCodec474"]:c18(),["SharedCodec475"]:c19(),["SharedCodec476"]:c20(),["SharedCodec477"]:c21(),["SharedCodec478"]:c22(),["SharedCodec479"]:c23(),["SharedCodec480"]:c24(),["SharedCodec481"]:c25(),["SharedCodec482"]:c26(),["SharedCodec483"]:c27(),["SharedCodec487"]:c28(),["SharedCodec488"]:c29()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateGiftCardRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
