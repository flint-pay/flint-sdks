import { d9344 as c0, d9345 as c29 } from '../descriptors/data/424.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c1 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10773 as c2, d10777 as c3, d10785 as c7, d10786 as c8 } from '../descriptors/data/508.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d1577 as c4 } from '../descriptors/data/79.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10877 as c5, d10879 as c6, d10880 as c9 } from '../descriptors/data/512.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10881 as c10, d10882 as c11, d10883 as c12, d10884 as c25, d10885 as c26, d10886 as c27, d10887 as c28 } from '../descriptors/data/513.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10796 as c13, d10797 as c14, d10798 as c15, d10799 as c16, d10800 as c17, d10807 as c18, d10809 as c19, d10810 as c20, d10811 as c21, d10812 as c22, d10813 as c23, d10814 as c24 } from '../descriptors/data/509.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d1577 as d1577 } from '../descriptors/data/79.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1577;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryAddressRequest"]:c0(),["MoneyValue"]:c1(),["OrderGiftCardAllocationAcceptance"]:c2(),["OrderPaymentIntentSelection"]:c3(),["PayOrderRequestConfirmPaymentIntents"]:c4(),["PaymentSourceCredential"]:c5(),["ReaderPaymentSourceTip"]:c6(),["SharedCodec2175"]:c7(),["SharedCodec2176"]:c8(),["SharedCodec2493"]:c9(),["SharedCodec2494"]:c10(),["SharedCodec2495"]:c11(),["SharedCodec2496"]:c12(),["SharedCodec2516"]:c13(),["SharedCodec2517"]:c14(),["SharedCodec2518"]:c15(),["SharedCodec2519"]:c16(),["SharedCodec2520"]:c17(),["SharedCodec2527"]:c18(),["SharedCodec2529"]:c19(),["SharedCodec2530"]:c20(),["SharedCodec2531"]:c21(),["SharedCodec2532"]:c22(),["SharedCodec2533"]:c23(),["SharedCodec2534"]:c24(),["SharedCodec360"]:c25(),["SharedCodec362"]:c26(),["SharedCodec363"]:c27(),["SharedCodec364"]:c28(),["SharedCodec843"]:c29()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePayOrderRequestConfirmPaymentIntents(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
