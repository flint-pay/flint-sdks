import { d8813 as c0, d8811 as c25, d8800 as c26, d8812 as c27 } from '../descriptors/data/393.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8933 as c1, d8934 as c7, d8940 as c10, d8936 as c11, d8937 as c12, d8941 as c18, d8932 as c20, d8938 as c44, d8939 as c45 } from '../descriptors/data/401.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8721 as c2, d8722 as c3, d8723 as c5, d8724 as c6, d8725 as c8, d8730 as c13, d8734 as c15 } from '../descriptors/data/388.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8878 as c4 } from '../descriptors/data/398.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8928 as c9, d8924 as c19, d8925 as c21, d8921 as c22, d8922 as c23, d8923 as c24, d8926 as c35, d8927 as c36 } from '../descriptors/data/400.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d280 as c14 } from '../descriptors/data/13.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8690 as c16 } from '../descriptors/data/386.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8554 as c17 } from '../descriptors/data/376.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8755 as c28, d8756 as c29, d8757 as c30, d8758 as c31, d8759 as c32, d8762 as c33, d8767 as c34, d8768 as c37, d8769 as c38, d8770 as c39 } from '../descriptors/data/390.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8773 as c40, d8774 as c41, d8777 as c42, d8778 as c43 } from '../descriptors/data/391.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d8790 as c46 } from '../descriptors/data/392.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { d280 as d280 } from '../descriptors/data/13.js?sdk=a448a873065c5ac1561f0f7bb3857cdca612c76d2f2590a8daf8a66a8b582aab';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d280;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CheckoutBuyerFieldsRequest"]:c1(),["CheckoutCustomTextWriteConfig"]:c2(),["CheckoutLegalConfigRequest"]:c3(),["CheckoutMarketingOptIn"]:c4(),["CheckoutPaymentConfigRequest"]:c5(),["CheckoutPrefillRequest"]:c6(),["CheckoutPromotionConfigRequest"]:c7(),["CheckoutQuickPayItemRequest"]:c8(),["CheckoutRedirectsRequest"]:c9(),["CheckoutTaxCalculationRequest"]:c10(),["CheckoutTaxConfigRequest"]:c11(),["CheckoutTipConfigRequest"]:c12(),["CreateCheckoutSessionDiscount"]:c13(),["CreateCheckoutSessionQuickPay"]:c14(),["CustomFieldRequest"]:c15(),["MetadataRequest"]:c16(),["MoneyValue"]:c17(),["OrderLineItemTaxRequest"]:c18(),["PlatformFeeMoney"]:c19(),["PlatformFeeRequest"]:c20(),["PlatformFeeRuleRequest"]:c21(),["PromotionRefInputPromotionCode"]:c22(),["PromotionRefInputPromotionID"]:c23(),["PromotionRefRequest"]:c24(),["SharedCodec2"]:c25(),["SharedCodec2644"]:c26(),["SharedCodec3"]:c27(),["SharedCodec398"]:c28(),["SharedCodec399"]:c29(),["SharedCodec400"]:c30(),["SharedCodec401"]:c31(),["SharedCodec402"]:c32(),["SharedCodec403"]:c33(),["SharedCodec404"]:c34(),["SharedCodec405"]:c35(),["SharedCodec406"]:c36(),["SharedCodec407"]:c37(),["SharedCodec408"]:c38(),["SharedCodec409"]:c39(),["SharedCodec412"]:c40(),["SharedCodec413"]:c41(),["SharedCodec416"]:c42(),["SharedCodec417"]:c43(),["SharedCodec857"]:c44(),["SharedCodec858"]:c45(),["ThemeConfigRequest"]:c46()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCheckoutSessionQuickPay(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
