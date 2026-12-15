import { d920 as c0 } from '../descriptors/data/51.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9715 as c1, d9716 as c2, d9717 as c3, d9718 as c4, d9719 as c5, d9720 as c6, d9721 as c7, d9722 as c8, d9723 as c9, d9724 as c10, d9725 as c11, d9726 as c12, d9727 as c13 } from '../descriptors/data/447.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9728 as c14, d9729 as c15, d9730 as c16, d9731 as c17 } from '../descriptors/data/448.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d920 as d920 } from '../descriptors/data/51.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d920;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["GiftCardFundingSourceRequest"]:c0(),["SharedCodec464"]:c1(),["SharedCodec465"]:c2(),["SharedCodec466"]:c3(),["SharedCodec467"]:c4(),["SharedCodec468"]:c5(),["SharedCodec469"]:c6(),["SharedCodec470"]:c7(),["SharedCodec471"]:c8(),["SharedCodec472"]:c9(),["SharedCodec473"]:c10(),["SharedCodec474"]:c11(),["SharedCodec475"]:c12(),["SharedCodec476"]:c13(),["SharedCodec477"]:c14(),["SharedCodec478"]:c15(),["SharedCodec479"]:c16(),["SharedCodec480"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeGiftCardFundingSourceRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
