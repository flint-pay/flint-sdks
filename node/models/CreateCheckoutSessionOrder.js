import { d8819 as c0, d8817 as c17, d8806 as c18, d8818 as c19 } from '../descriptors/data/394.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8939 as c1, d8940 as c7, d8943 as c9, d8938 as c15, d8944 as c36, d8945 as c37 } from '../descriptors/data/402.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8727 as c2, d8728 as c3, d8729 as c5, d8730 as c6, d8740 as c11 } from '../descriptors/data/389.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8884 as c4 } from '../descriptors/data/399.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8934 as c8, d8930 as c14, d8931 as c16, d8932 as c27, d8933 as c28 } from '../descriptors/data/401.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d278 as c10 } from '../descriptors/data/13.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8696 as c12 } from '../descriptors/data/387.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8560 as c13 } from '../descriptors/data/377.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8761 as c20, d8762 as c21, d8763 as c22, d8764 as c23, d8765 as c24, d8767 as c25, d8773 as c26, d8774 as c29, d8775 as c30, d8776 as c31 } from '../descriptors/data/391.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8779 as c32, d8780 as c33, d8781 as c34, d8782 as c35 } from '../descriptors/data/392.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d8796 as c38 } from '../descriptors/data/393.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { d278 as d278 } from '../descriptors/data/13.js?sdk=51bca92cafb2d397d45e383f2247f965fbaf05cba442f84d4c89b6ce34651919';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d278;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CheckoutBuyerFieldsRequest"]:c1(),["CheckoutCustomTextWriteConfig"]:c2(),["CheckoutLegalConfigRequest"]:c3(),["CheckoutMarketingOptIn"]:c4(),["CheckoutPaymentConfigRequest"]:c5(),["CheckoutPrefillRequest"]:c6(),["CheckoutPromotionConfigRequest"]:c7(),["CheckoutRedirectsRequest"]:c8(),["CheckoutTipConfigRequest"]:c9(),["CreateCheckoutSessionOrder"]:c10(),["CustomFieldRequest"]:c11(),["MetadataRequest"]:c12(),["MoneyValue"]:c13(),["PlatformFeeMoney"]:c14(),["PlatformFeeRequest"]:c15(),["PlatformFeeRuleRequest"]:c16(),["SharedCodec2"]:c17(),["SharedCodec2645"]:c18(),["SharedCodec3"]:c19(),["SharedCodec398"]:c20(),["SharedCodec399"]:c21(),["SharedCodec400"]:c22(),["SharedCodec401"]:c23(),["SharedCodec402"]:c24(),["SharedCodec403"]:c25(),["SharedCodec404"]:c26(),["SharedCodec405"]:c27(),["SharedCodec406"]:c28(),["SharedCodec407"]:c29(),["SharedCodec408"]:c30(),["SharedCodec409"]:c31(),["SharedCodec412"]:c32(),["SharedCodec413"]:c33(),["SharedCodec414"]:c34(),["SharedCodec415"]:c35(),["SharedCodec857"]:c36(),["SharedCodec858"]:c37(),["ThemeConfigRequest"]:c38()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCheckoutSessionOrder(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
