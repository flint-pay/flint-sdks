import { d9373 as c0, d9374 as c29 } from '../descriptors/data/425.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d8552 as c1 } from '../descriptors/data/376.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10805 as c2, d10809 as c3, d10816 as c7, d10817 as c8 } from '../descriptors/data/509.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d1588 as c4 } from '../descriptors/data/79.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10911 as c5, d10913 as c6, d10914 as c9 } from '../descriptors/data/513.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10915 as c10, d10916 as c11, d10917 as c12, d10918 as c25, d10919 as c26, d10920 as c27, d10921 as c28 } from '../descriptors/data/514.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d10827 as c13, d10828 as c14, d10829 as c15, d10830 as c16, d10831 as c17, d10838 as c18, d10840 as c19, d10841 as c20, d10842 as c21, d10843 as c22, d10844 as c23, d10845 as c24 } from '../descriptors/data/510.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { d1588 as d1588 } from '../descriptors/data/79.js?sdk=4804057c4ee10ad230fbd43a5ad26fba70823ba4fbf3c14e1624ef0fbf114f98';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d1588;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["DeliveryAddressRequest"]:c0(),["MoneyValue"]:c1(),["OrderGiftCardAllocationAcceptance"]:c2(),["OrderPaymentIntentSelection"]:c3(),["PayOrderRequestConfirmPaymentIntents"]:c4(),["PaymentSourceCredential"]:c5(),["ReaderPaymentSourceTip"]:c6(),["SharedCodec2195"]:c7(),["SharedCodec2196"]:c8(),["SharedCodec2526"]:c9(),["SharedCodec2527"]:c10(),["SharedCodec2528"]:c11(),["SharedCodec2529"]:c12(),["SharedCodec2548"]:c13(),["SharedCodec2549"]:c14(),["SharedCodec2550"]:c15(),["SharedCodec2551"]:c16(),["SharedCodec2552"]:c17(),["SharedCodec2559"]:c18(),["SharedCodec2561"]:c19(),["SharedCodec2562"]:c20(),["SharedCodec2563"]:c21(),["SharedCodec2564"]:c22(),["SharedCodec2565"]:c23(),["SharedCodec2566"]:c24(),["SharedCodec379"]:c25(),["SharedCodec381"]:c26(),["SharedCodec382"]:c27(),["SharedCodec383"]:c28(),["SharedCodec861"]:c29()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makePayOrderRequestConfirmPaymentIntents(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
