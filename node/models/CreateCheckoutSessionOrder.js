import { d8813 as c0, d8811 as c17, d8800 as c18, d8812 as c19 } from '../descriptors/data/393.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8933 as c1, d8934 as c7, d8937 as c9, d8932 as c15, d8938 as c36, d8939 as c37 } from '../descriptors/data/401.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8721 as c2, d8722 as c3, d8723 as c5, d8724 as c6, d8734 as c11 } from '../descriptors/data/388.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8878 as c4 } from '../descriptors/data/398.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8928 as c8, d8924 as c14, d8925 as c16, d8926 as c27, d8927 as c28 } from '../descriptors/data/400.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d278 as c10 } from '../descriptors/data/13.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8690 as c12 } from '../descriptors/data/386.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8554 as c13 } from '../descriptors/data/376.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8755 as c20, d8756 as c21, d8757 as c22, d8758 as c23, d8759 as c24, d8762 as c25, d8767 as c26, d8768 as c29, d8769 as c30, d8770 as c31 } from '../descriptors/data/390.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8773 as c32, d8774 as c33, d8775 as c34, d8776 as c35 } from '../descriptors/data/391.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8790 as c38 } from '../descriptors/data/392.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d278 as d278 } from '../descriptors/data/13.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d278;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CheckoutBuyerFieldsRequest"]:c1(),["CheckoutCustomTextWriteConfig"]:c2(),["CheckoutLegalConfigRequest"]:c3(),["CheckoutMarketingOptIn"]:c4(),["CheckoutPaymentConfigRequest"]:c5(),["CheckoutPrefillRequest"]:c6(),["CheckoutPromotionConfigRequest"]:c7(),["CheckoutRedirectsRequest"]:c8(),["CheckoutTipConfigRequest"]:c9(),["CreateCheckoutSessionOrder"]:c10(),["CustomFieldRequest"]:c11(),["MetadataRequest"]:c12(),["MoneyValue"]:c13(),["PlatformFeeMoney"]:c14(),["PlatformFeeRequest"]:c15(),["PlatformFeeRuleRequest"]:c16(),["SharedCodec2"]:c17(),["SharedCodec2644"]:c18(),["SharedCodec3"]:c19(),["SharedCodec398"]:c20(),["SharedCodec399"]:c21(),["SharedCodec400"]:c22(),["SharedCodec401"]:c23(),["SharedCodec402"]:c24(),["SharedCodec403"]:c25(),["SharedCodec404"]:c26(),["SharedCodec405"]:c27(),["SharedCodec406"]:c28(),["SharedCodec407"]:c29(),["SharedCodec408"]:c30(),["SharedCodec409"]:c31(),["SharedCodec412"]:c32(),["SharedCodec413"]:c33(),["SharedCodec414"]:c34(),["SharedCodec415"]:c35(),["SharedCodec857"]:c36(),["SharedCodec858"]:c37(),["ThemeConfigRequest"]:c38()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCheckoutSessionOrder(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
