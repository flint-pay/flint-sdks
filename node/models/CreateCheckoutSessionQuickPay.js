import { d8819 as c0, d8817 as c25, d8806 as c26, d8818 as c27 } from '../descriptors/data/394.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8939 as c1, d8940 as c7, d8946 as c10, d8942 as c11, d8943 as c12, d8947 as c18, d8938 as c20, d8944 as c44, d8945 as c45 } from '../descriptors/data/402.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8727 as c2, d8728 as c3, d8729 as c5, d8730 as c6, d8731 as c8, d8736 as c13, d8740 as c15 } from '../descriptors/data/389.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8884 as c4 } from '../descriptors/data/399.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8934 as c9, d8930 as c19, d8931 as c21, d8927 as c22, d8928 as c23, d8929 as c24, d8932 as c35, d8933 as c36 } from '../descriptors/data/401.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d280 as c14 } from '../descriptors/data/13.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8696 as c16 } from '../descriptors/data/387.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c17 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8761 as c28, d8762 as c29, d8763 as c30, d8764 as c31, d8765 as c32, d8767 as c33, d8773 as c34, d8774 as c37, d8775 as c38, d8776 as c39 } from '../descriptors/data/391.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8779 as c40, d8780 as c41, d8783 as c42, d8784 as c43 } from '../descriptors/data/392.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8796 as c46 } from '../descriptors/data/393.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d280 as d280 } from '../descriptors/data/13.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d280;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CheckoutBuyerFieldsRequest"]:c1(),["CheckoutCustomTextWriteConfig"]:c2(),["CheckoutLegalConfigRequest"]:c3(),["CheckoutMarketingOptIn"]:c4(),["CheckoutPaymentConfigRequest"]:c5(),["CheckoutPrefillRequest"]:c6(),["CheckoutPromotionConfigRequest"]:c7(),["CheckoutQuickPayItemRequest"]:c8(),["CheckoutRedirectsRequest"]:c9(),["CheckoutTaxCalculationRequest"]:c10(),["CheckoutTaxConfigRequest"]:c11(),["CheckoutTipConfigRequest"]:c12(),["CreateCheckoutSessionDiscount"]:c13(),["CreateCheckoutSessionQuickPay"]:c14(),["CustomFieldRequest"]:c15(),["MetadataRequest"]:c16(),["MoneyValue"]:c17(),["OrderLineItemTaxRequest"]:c18(),["PlatformFeeMoney"]:c19(),["PlatformFeeRequest"]:c20(),["PlatformFeeRuleRequest"]:c21(),["PromotionRefInputPromotionCode"]:c22(),["PromotionRefInputPromotionID"]:c23(),["PromotionRefRequest"]:c24(),["SharedCodec2"]:c25(),["SharedCodec2645"]:c26(),["SharedCodec3"]:c27(),["SharedCodec398"]:c28(),["SharedCodec399"]:c29(),["SharedCodec400"]:c30(),["SharedCodec401"]:c31(),["SharedCodec402"]:c32(),["SharedCodec403"]:c33(),["SharedCodec404"]:c34(),["SharedCodec405"]:c35(),["SharedCodec406"]:c36(),["SharedCodec407"]:c37(),["SharedCodec408"]:c38(),["SharedCodec409"]:c39(),["SharedCodec412"]:c40(),["SharedCodec413"]:c41(),["SharedCodec416"]:c42(),["SharedCodec417"]:c43(),["SharedCodec857"]:c44(),["SharedCodec858"]:c45(),["ThemeConfigRequest"]:c46()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCheckoutSessionQuickPay(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
