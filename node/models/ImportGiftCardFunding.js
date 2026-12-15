import { d9789 as c0 } from '../descriptors/data/450.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c1 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9801 as c2, d9802 as c3 } from '../descriptors/data/451.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9712 as c4, d9713 as c5, d9714 as c6, d9715 as c7, d9716 as c8, d9717 as c9, d9718 as c10, d9719 as c11, d9720 as c12, d9721 as c13, d9722 as c14, d9723 as c15, d9724 as c16, d9725 as c17, d9726 as c18, d9727 as c19 } from '../descriptors/data/447.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9728 as c20, d9729 as c21, d9730 as c22, d9731 as c23 } from '../descriptors/data/448.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9789 as d9789 } from '../descriptors/data/450.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9789;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ImportGiftCardFunding"]:c0(),["MoneyValue"]:c1(),["SharedCodec1520"]:c2(),["SharedCodec1521"]:c3(),["SharedCodec460"]:c4(),["SharedCodec461"]:c5(),["SharedCodec463"]:c6(),["SharedCodec464"]:c7(),["SharedCodec465"]:c8(),["SharedCodec466"]:c9(),["SharedCodec467"]:c10(),["SharedCodec468"]:c11(),["SharedCodec469"]:c12(),["SharedCodec470"]:c13(),["SharedCodec471"]:c14(),["SharedCodec472"]:c15(),["SharedCodec473"]:c16(),["SharedCodec474"]:c17(),["SharedCodec475"]:c18(),["SharedCodec476"]:c19(),["SharedCodec477"]:c20(),["SharedCodec478"]:c21(),["SharedCodec479"]:c22(),["SharedCodec480"]:c23()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeImportGiftCardFunding(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
