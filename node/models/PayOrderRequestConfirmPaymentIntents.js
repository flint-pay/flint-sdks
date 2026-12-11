import { d9309 as c0, d9310 as c29 } from '../descriptors/data/422.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8505 as c1 } from '../descriptors/data/374.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10735 as c2, d10739 as c3, d10746 as c7, d10747 as c8 } from '../descriptors/data/505.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d1574 as c4 } from '../descriptors/data/78.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10837 as c5, d10839 as c6, d10840 as c9, d10841 as c10 } from '../descriptors/data/509.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10842 as c11, d10843 as c12, d10844 as c25, d10845 as c26, d10846 as c27, d10847 as c28 } from '../descriptors/data/510.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10757 as c13, d10758 as c14, d10759 as c15, d10760 as c16, d10761 as c17, d10768 as c18, d10770 as c19, d10771 as c20, d10772 as c21, d10773 as c22, d10774 as c23, d10775 as c24 } from '../descriptors/data/506.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d1574 as d1574 } from '../descriptors/data/78.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1574;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryAddressRequest"]:c0(),["MoneyValue"]:c1(),["OrderGiftCardAllocationAcceptance"]:c2(),["OrderPaymentIntentSelection"]:c3(),["PayOrderRequestConfirmPaymentIntents"]:c4(),["PaymentSourceCredential"]:c5(),["ReaderPaymentSourceTip"]:c6(),["SharedCodec2163"]:c7(),["SharedCodec2164"]:c8(),["SharedCodec2478"]:c9(),["SharedCodec2479"]:c10(),["SharedCodec2480"]:c11(),["SharedCodec2481"]:c12(),["SharedCodec2501"]:c13(),["SharedCodec2502"]:c14(),["SharedCodec2503"]:c15(),["SharedCodec2504"]:c16(),["SharedCodec2505"]:c17(),["SharedCodec2512"]:c18(),["SharedCodec2514"]:c19(),["SharedCodec2515"]:c20(),["SharedCodec2516"]:c21(),["SharedCodec2517"]:c22(),["SharedCodec2518"]:c23(),["SharedCodec2519"]:c24(),["SharedCodec358"]:c25(),["SharedCodec360"]:c26(),["SharedCodec361"]:c27(),["SharedCodec362"]:c28(),["SharedCodec831"]:c29()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePayOrderRequestConfirmPaymentIntents(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
