import { d9373 as c0, d9374 as c32 } from '../descriptors/data/425.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c1 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10806 as c2, d10817 as c9, d10818 as c10 } from '../descriptors/data/509.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d1589 as c3 } from '../descriptors/data/79.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10912 as c4, d10913 as c5, d10914 as c8, d10915 as c11 } from '../descriptors/data/513.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8922 as c6 } from '../descriptors/data/400.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8930 as c7 } from '../descriptors/data/401.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10916 as c12, d10917 as c13, d10918 as c14, d10919 as c27, d10920 as c28, d10921 as c29, d10922 as c30 } from '../descriptors/data/514.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10828 as c15, d10829 as c16, d10830 as c17, d10831 as c18, d10832 as c19, d10833 as c20, d10834 as c21, d10835 as c22, d10836 as c23, d10837 as c24, d10838 as c25, d10839 as c26 } from '../descriptors/data/510.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8678 as c31 } from '../descriptors/data/385.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d1589 as d1589 } from '../descriptors/data/79.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1589;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryAddressRequest"]:c0(),["MoneyValue"]:c1(),["OrderGiftCardAllocationAcceptance"]:c2(),["PayOrderRequestPay"]:c3(),["PaymentSourceCredential"]:c4(),["PaymentSplitRequest"]:c5(),["PlatformFeeMoney"]:c6(),["PlatformFeeRequest"]:c7(),["ReaderPaymentSourceTip"]:c8(),["SharedCodec2200"]:c9(),["SharedCodec2201"]:c10(),["SharedCodec2528"]:c11(),["SharedCodec2529"]:c12(),["SharedCodec2530"]:c13(),["SharedCodec2531"]:c14(),["SharedCodec2550"]:c15(),["SharedCodec2551"]:c16(),["SharedCodec2552"]:c17(),["SharedCodec2553"]:c18(),["SharedCodec2554"]:c19(),["SharedCodec2555"]:c20(),["SharedCodec2556"]:c21(),["SharedCodec2557"]:c22(),["SharedCodec2558"]:c23(),["SharedCodec2559"]:c24(),["SharedCodec2560"]:c25(),["SharedCodec2561"]:c26(),["SharedCodec379"]:c27(),["SharedCodec381"]:c28(),["SharedCodec382"]:c29(),["SharedCodec383"]:c30(),["SharedCodec47"]:c31(),["SharedCodec861"]:c32()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePayOrderRequestPay(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
