import { d8747 as c0, d8745 as c24, d8746 as c28 } from '../descriptors/data/391.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8867 as c1, d8868 as c7, d8862 as c8, d8869 as c9, d8874 as c10, d8870 as c11, d8871 as c12, d8866 as c19, d8864 as c25, d8865 as c26, d8876 as c29, d8877 as c30, d8872 as c41, d8873 as c42, d8878 as c43 } from '../descriptors/data/398.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8666 as c2, d8667 as c3, d8668 as c5, d8669 as c6, d8675 as c13, d8678 as c15 } from '../descriptors/data/385.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8811 as c4 } from '../descriptors/data/395.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d274 as c14 } from '../descriptors/data/13.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8635 as c16 } from '../descriptors/data/383.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8505 as c17 } from '../descriptors/data/374.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8857 as c18, d8858 as c20, d8854 as c21, d8855 as c22, d8856 as c23, d8859 as c31, d8860 as c32, d8861 as c33 } from '../descriptors/data/397.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8734 as c27 } from '../descriptors/data/390.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8695 as c34, d8696 as c35, d8697 as c36 } from '../descriptors/data/387.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8700 as c37, d8701 as c38 } from '../descriptors/data/388.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d8710 as c39, d8711 as c40, d8724 as c44 } from '../descriptors/data/389.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { d274 as d274 } from '../descriptors/data/13.js?sdk=9cce36067fcbabaa3d72c83d39034ab385c24cbfc9954bad694b49328717c584';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d274;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CheckoutBuyerFieldsRequest"]:c1(),["CheckoutCustomTextWriteConfig"]:c2(),["CheckoutLegalConfigRequest"]:c3(),["CheckoutMarketingOptIn"]:c4(),["CheckoutPaymentConfigRequest"]:c5(),["CheckoutPrefillRequest"]:c6(),["CheckoutPromotionConfigRequest"]:c7(),["CheckoutRedirectsRequest"]:c8(),["CheckoutSubscriptionTermsRequest"]:c9(),["CheckoutTaxCalculationRequest"]:c10(),["CheckoutTaxConfigRequest"]:c11(),["CheckoutTipConfigRequest"]:c12(),["CreateCheckoutSessionDiscount"]:c13(),["CreateCheckoutSessionSubscriptionPlan"]:c14(),["CustomFieldRequest"]:c15(),["MetadataRequest"]:c16(),["MoneyValue"]:c17(),["PlatformFeeMoney"]:c18(),["PlatformFeeRequest"]:c19(),["PlatformFeeRuleRequest"]:c20(),["PromotionRefInputPromotionCode"]:c21(),["PromotionRefInputPromotionID"]:c22(),["PromotionRefRequest"]:c23(),["SharedCodec2"]:c24(),["SharedCodec245"]:c25(),["SharedCodec246"]:c26(),["SharedCodec2599"]:c27(),["SharedCodec3"]:c28(),["SharedCodec340"]:c29(),["SharedCodec341"]:c30(),["SharedCodec377"]:c31(),["SharedCodec378"]:c32(),["SharedCodec379"]:c33(),["SharedCodec380"]:c34(),["SharedCodec381"]:c35(),["SharedCodec382"]:c36(),["SharedCodec385"]:c37(),["SharedCodec386"]:c38(),["SharedCodec394"]:c39(),["SharedCodec395"]:c40(),["SharedCodec827"]:c41(),["SharedCodec828"]:c42(),["SubscriptionPlanChangeLineItemRequest"]:c43(),["ThemeConfigRequest"]:c44()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCheckoutSessionSubscriptionPlan(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
