import { d9373 as c0, d9374 as c29 } from '../descriptors/data/425.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c1 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10806 as c2, d10810 as c3, d10817 as c7, d10818 as c8 } from '../descriptors/data/509.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d1588 as c4 } from '../descriptors/data/79.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10912 as c5, d10914 as c6, d10915 as c9 } from '../descriptors/data/513.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10916 as c10, d10917 as c11, d10918 as c12, d10919 as c25, d10920 as c26, d10921 as c27, d10922 as c28 } from '../descriptors/data/514.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d10828 as c13, d10829 as c14, d10830 as c15, d10831 as c16, d10832 as c17, d10839 as c18, d10841 as c19, d10842 as c20, d10843 as c21, d10844 as c22, d10845 as c23, d10846 as c24 } from '../descriptors/data/510.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d1588 as d1588 } from '../descriptors/data/79.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1588;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryAddressRequest"]:c0(),["MoneyValue"]:c1(),["OrderGiftCardAllocationAcceptance"]:c2(),["OrderPaymentIntentSelection"]:c3(),["PayOrderRequestConfirmPaymentIntents"]:c4(),["PaymentSourceCredential"]:c5(),["ReaderPaymentSourceTip"]:c6(),["SharedCodec2200"]:c7(),["SharedCodec2201"]:c8(),["SharedCodec2528"]:c9(),["SharedCodec2529"]:c10(),["SharedCodec2530"]:c11(),["SharedCodec2531"]:c12(),["SharedCodec2550"]:c13(),["SharedCodec2551"]:c14(),["SharedCodec2552"]:c15(),["SharedCodec2553"]:c16(),["SharedCodec2554"]:c17(),["SharedCodec2561"]:c18(),["SharedCodec2563"]:c19(),["SharedCodec2564"]:c20(),["SharedCodec2565"]:c21(),["SharedCodec2566"]:c22(),["SharedCodec2567"]:c23(),["SharedCodec2568"]:c24(),["SharedCodec379"]:c25(),["SharedCodec381"]:c26(),["SharedCodec382"]:c27(),["SharedCodec383"]:c28(),["SharedCodec861"]:c29()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePayOrderRequestConfirmPaymentIntents(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
