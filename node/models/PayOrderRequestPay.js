import { d9309 as c0, d9310 as c32 } from '../descriptors/data/422.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8505 as c1 } from '../descriptors/data/374.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10735 as c2, d10746 as c9, d10747 as c10 } from '../descriptors/data/505.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d1575 as c3 } from '../descriptors/data/79.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10837 as c4, d10838 as c5, d10839 as c8, d10840 as c12, d10841 as c13 } from '../descriptors/data/509.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8857 as c6 } from '../descriptors/data/397.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d8866 as c7 } from '../descriptors/data/398.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9658 as c11 } from '../descriptors/data/443.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10842 as c14, d10843 as c15, d10844 as c28, d10845 as c29, d10846 as c30, d10847 as c31 } from '../descriptors/data/510.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d10757 as c16, d10758 as c17, d10759 as c18, d10760 as c19, d10761 as c20, d10762 as c21, d10763 as c22, d10764 as c23, d10765 as c24, d10766 as c25, d10767 as c26, d10768 as c27 } from '../descriptors/data/506.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d1575 as d1575 } from '../descriptors/data/79.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1575;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryAddressRequest"]:c0(),["MoneyValue"]:c1(),["OrderGiftCardAllocationAcceptance"]:c2(),["PayOrderRequestPay"]:c3(),["PaymentSourceCredential"]:c4(),["PaymentSplitRequest"]:c5(),["PlatformFeeMoney"]:c6(),["PlatformFeeRequest"]:c7(),["ReaderPaymentSourceTip"]:c8(),["SharedCodec2163"]:c9(),["SharedCodec2164"]:c10(),["SharedCodec229"]:c11(),["SharedCodec2478"]:c12(),["SharedCodec2479"]:c13(),["SharedCodec2480"]:c14(),["SharedCodec2481"]:c15(),["SharedCodec2501"]:c16(),["SharedCodec2502"]:c17(),["SharedCodec2503"]:c18(),["SharedCodec2504"]:c19(),["SharedCodec2505"]:c20(),["SharedCodec2506"]:c21(),["SharedCodec2507"]:c22(),["SharedCodec2508"]:c23(),["SharedCodec2509"]:c24(),["SharedCodec2510"]:c25(),["SharedCodec2511"]:c26(),["SharedCodec2512"]:c27(),["SharedCodec358"]:c28(),["SharedCodec360"]:c29(),["SharedCodec361"]:c30(),["SharedCodec362"]:c31(),["SharedCodec831"]:c32()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePayOrderRequestPay(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
