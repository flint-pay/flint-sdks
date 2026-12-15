import { d249 as c0 } from '../descriptors/data/11.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10877 as c1, d10879 as c2, d10880 as c3 } from '../descriptors/data/512.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10881 as c4, d10882 as c5, d10883 as c6, d10884 as c11, d10885 as c13, d10886 as c14, d10887 as c15 } from '../descriptors/data/513.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11016 as c7, d11018 as c8, d11020 as c9, d11022 as c10, d11023 as c12 } from '../descriptors/data/521.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d249 as d249 } from '../descriptors/data/11.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d249;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["ConfirmPaymentIntentRequest"]:c0(),["PaymentSourceCredential"]:c1(),["ReaderPaymentSourceTip"]:c2(),["SharedCodec2493"]:c3(),["SharedCodec2494"]:c4(),["SharedCodec2495"]:c5(),["SharedCodec2496"]:c6(),["SharedCodec356"]:c7(),["SharedCodec357"]:c8(),["SharedCodec358"]:c9(),["SharedCodec359"]:c10(),["SharedCodec360"]:c11(),["SharedCodec361"]:c12(),["SharedCodec362"]:c13(),["SharedCodec363"]:c14(),["SharedCodec364"]:c15()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeConfirmPaymentIntentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
