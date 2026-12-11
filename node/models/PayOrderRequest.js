import { d9309 as c0, d9310 as c47 } from '../descriptors/data/422.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8505 as c1 } from '../descriptors/data/374.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10735 as c2, d10739 as c3, d10742 as c6, d10746 as c11, d10747 as c12 } from '../descriptors/data/505.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d1573 as c4 } from '../descriptors/data/78.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10837 as c5, d10838 as c7, d10839 as c10, d10840 as c14, d10841 as c15 } from '../descriptors/data/509.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8857 as c8 } from '../descriptors/data/397.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8866 as c9 } from '../descriptors/data/398.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9658 as c13 } from '../descriptors/data/443.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10842 as c16, d10843 as c17, d10844 as c43, d10845 as c44, d10846 as c45, d10847 as c46 } from '../descriptors/data/510.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10756 as c18, d10757 as c19, d10758 as c20, d10759 as c21, d10760 as c22, d10761 as c23, d10762 as c24, d10763 as c25, d10764 as c26, d10765 as c27, d10766 as c28, d10767 as c29, d10768 as c30, d10769 as c31, d10770 as c32, d10771 as c33, d10772 as c34, d10773 as c35, d10774 as c36, d10775 as c37, d10776 as c38 } from '../descriptors/data/506.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10777 as c39, d10778 as c40, d10779 as c41, d10780 as c42 } from '../descriptors/data/507.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d1573 as d1573 } from '../descriptors/data/78.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1573;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryAddressRequest"]:c0(),["MoneyValue"]:c1(),["OrderGiftCardAllocationAcceptance"]:c2(),["OrderPaymentIntentSelection"]:c3(),["PayOrderRequest"]:c4(),["PaymentSourceCredential"]:c5(),["PaymentSourceCredentialStripePaymentMethod"]:c6(),["PaymentSplitRequest"]:c7(),["PlatformFeeMoney"]:c8(),["PlatformFeeRequest"]:c9(),["ReaderPaymentSourceTip"]:c10(),["SharedCodec2163"]:c11(),["SharedCodec2164"]:c12(),["SharedCodec229"]:c13(),["SharedCodec2478"]:c14(),["SharedCodec2479"]:c15(),["SharedCodec2480"]:c16(),["SharedCodec2481"]:c17(),["SharedCodec2500"]:c18(),["SharedCodec2501"]:c19(),["SharedCodec2502"]:c20(),["SharedCodec2503"]:c21(),["SharedCodec2504"]:c22(),["SharedCodec2505"]:c23(),["SharedCodec2506"]:c24(),["SharedCodec2507"]:c25(),["SharedCodec2508"]:c26(),["SharedCodec2509"]:c27(),["SharedCodec2510"]:c28(),["SharedCodec2511"]:c29(),["SharedCodec2512"]:c30(),["SharedCodec2513"]:c31(),["SharedCodec2514"]:c32(),["SharedCodec2515"]:c33(),["SharedCodec2516"]:c34(),["SharedCodec2517"]:c35(),["SharedCodec2518"]:c36(),["SharedCodec2519"]:c37(),["SharedCodec2520"]:c38(),["SharedCodec2521"]:c39(),["SharedCodec2522"]:c40(),["SharedCodec2523"]:c41(),["SharedCodec2524"]:c42(),["SharedCodec358"]:c43(),["SharedCodec360"]:c44(),["SharedCodec361"]:c45(),["SharedCodec362"]:c46(),["SharedCodec831"]:c47()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePayOrderRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
