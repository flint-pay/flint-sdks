import { d9344 as c0, d9345 as c32 } from '../descriptors/data/424.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c1 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10773 as c2, d10785 as c9, d10786 as c10 } from '../descriptors/data/508.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d1578 as c3 } from '../descriptors/data/79.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10877 as c4, d10878 as c5, d10879 as c8, d10880 as c12 } from '../descriptors/data/512.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8893 as c6 } from '../descriptors/data/399.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8901 as c7 } from '../descriptors/data/400.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9693 as c11 } from '../descriptors/data/445.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10881 as c13, d10882 as c14, d10883 as c15, d10884 as c28, d10885 as c29, d10886 as c30, d10887 as c31 } from '../descriptors/data/513.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10796 as c16, d10797 as c17, d10798 as c18, d10799 as c19, d10800 as c20, d10801 as c21, d10802 as c22, d10803 as c23, d10804 as c24, d10805 as c25, d10806 as c26, d10807 as c27 } from '../descriptors/data/509.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d1578 as d1578 } from '../descriptors/data/79.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1578;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryAddressRequest"]:c0(),["MoneyValue"]:c1(),["OrderGiftCardAllocationAcceptance"]:c2(),["PayOrderRequestPay"]:c3(),["PaymentSourceCredential"]:c4(),["PaymentSplitRequest"]:c5(),["PlatformFeeMoney"]:c6(),["PlatformFeeRequest"]:c7(),["ReaderPaymentSourceTip"]:c8(),["SharedCodec2175"]:c9(),["SharedCodec2176"]:c10(),["SharedCodec229"]:c11(),["SharedCodec2493"]:c12(),["SharedCodec2494"]:c13(),["SharedCodec2495"]:c14(),["SharedCodec2496"]:c15(),["SharedCodec2516"]:c16(),["SharedCodec2517"]:c17(),["SharedCodec2518"]:c18(),["SharedCodec2519"]:c19(),["SharedCodec2520"]:c20(),["SharedCodec2521"]:c21(),["SharedCodec2522"]:c22(),["SharedCodec2523"]:c23(),["SharedCodec2524"]:c24(),["SharedCodec2525"]:c25(),["SharedCodec2526"]:c26(),["SharedCodec2527"]:c27(),["SharedCodec360"]:c28(),["SharedCodec362"]:c29(),["SharedCodec363"]:c30(),["SharedCodec364"]:c31(),["SharedCodec843"]:c32()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePayOrderRequestPay(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
