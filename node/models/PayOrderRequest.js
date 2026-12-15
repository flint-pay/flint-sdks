import { d9344 as c0, d9345 as c47 } from '../descriptors/data/424.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c1 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10773 as c2, d10777 as c3, d10781 as c6, d10785 as c11, d10786 as c12 } from '../descriptors/data/508.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d1576 as c4 } from '../descriptors/data/79.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10877 as c5, d10878 as c7, d10879 as c10, d10880 as c14 } from '../descriptors/data/512.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8893 as c8 } from '../descriptors/data/399.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8901 as c9 } from '../descriptors/data/400.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9693 as c13 } from '../descriptors/data/445.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10881 as c15, d10882 as c16, d10883 as c17, d10884 as c43, d10885 as c44, d10886 as c45, d10887 as c46 } from '../descriptors/data/513.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10795 as c18, d10796 as c19, d10797 as c20, d10798 as c21, d10799 as c22, d10800 as c23, d10801 as c24, d10802 as c25, d10803 as c26, d10804 as c27, d10805 as c28, d10806 as c29, d10807 as c30, d10808 as c31, d10809 as c32, d10810 as c33, d10811 as c34, d10812 as c35, d10813 as c36, d10814 as c37, d10815 as c38 } from '../descriptors/data/509.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10816 as c39, d10817 as c40, d10818 as c41, d10819 as c42 } from '../descriptors/data/510.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d1576 as d1576 } from '../descriptors/data/79.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1576;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryAddressRequest"]:c0(),["MoneyValue"]:c1(),["OrderGiftCardAllocationAcceptance"]:c2(),["OrderPaymentIntentSelection"]:c3(),["PayOrderRequest"]:c4(),["PaymentSourceCredential"]:c5(),["PaymentSourceCredentialStripePaymentMethod"]:c6(),["PaymentSplitRequest"]:c7(),["PlatformFeeMoney"]:c8(),["PlatformFeeRequest"]:c9(),["ReaderPaymentSourceTip"]:c10(),["SharedCodec2175"]:c11(),["SharedCodec2176"]:c12(),["SharedCodec229"]:c13(),["SharedCodec2493"]:c14(),["SharedCodec2494"]:c15(),["SharedCodec2495"]:c16(),["SharedCodec2496"]:c17(),["SharedCodec2515"]:c18(),["SharedCodec2516"]:c19(),["SharedCodec2517"]:c20(),["SharedCodec2518"]:c21(),["SharedCodec2519"]:c22(),["SharedCodec2520"]:c23(),["SharedCodec2521"]:c24(),["SharedCodec2522"]:c25(),["SharedCodec2523"]:c26(),["SharedCodec2524"]:c27(),["SharedCodec2525"]:c28(),["SharedCodec2526"]:c29(),["SharedCodec2527"]:c30(),["SharedCodec2528"]:c31(),["SharedCodec2529"]:c32(),["SharedCodec2530"]:c33(),["SharedCodec2531"]:c34(),["SharedCodec2532"]:c35(),["SharedCodec2533"]:c36(),["SharedCodec2534"]:c37(),["SharedCodec2535"]:c38(),["SharedCodec2536"]:c39(),["SharedCodec2537"]:c40(),["SharedCodec2538"]:c41(),["SharedCodec2539"]:c42(),["SharedCodec360"]:c43(),["SharedCodec362"]:c44(),["SharedCodec363"]:c45(),["SharedCodec364"]:c46(),["SharedCodec843"]:c47()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePayOrderRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
