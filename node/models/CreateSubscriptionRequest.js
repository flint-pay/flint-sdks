import { d8796 as c0, d8794 as c10, d8783 as c13, d8795 as c14 } from '../descriptors/data/392.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d468 as c1 } from '../descriptors/data/28.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9539 as c2 } from '../descriptors/data/434.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8673 as c3 } from '../descriptors/data/385.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c4 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8907 as c5, d8903 as c6, d8904 as c7, d8905 as c8 } from '../descriptors/data/399.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10591 as c9, d10593 as c36 } from '../descriptors/data/496.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8912 as c11, d8913 as c12, d8924 as c25, d8925 as c26, d8926 as c38 } from '../descriptors/data/400.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11905 as c15, d11906 as c16, d11907 as c19, d11908 as c20, d11909 as c21, d11910 as c22, d11911 as c23, d11912 as c24, d11913 as c27, d11914 as c28, d11915 as c29, d11916 as c30, d11917 as c31, d11918 as c32, d11919 as c33, d11920 as c34, d11921 as c37, d11922 as c39, d11923 as c40 } from '../descriptors/data/576.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10487 as c17, d10488 as c18, d10489 as c35 } from '../descriptors/data/490.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11924 as c41, d11925 as c42 } from '../descriptors/data/577.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d468 as d468 } from '../descriptors/data/28.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d468;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateSubscriptionRequest"]:c1(),["DeliverySelectionRecipientRequest"]:c2(),["MetadataRequest"]:c3(),["MoneyValue"]:c4(),["PlatformFeeRuleRequest"]:c5(),["PromotionRefInputPromotionCode"]:c6(),["PromotionRefInputPromotionID"]:c7(),["PromotionRefRequest"]:c8(),["SharedCodec199"]:c9(),["SharedCodec2"]:c10(),["SharedCodec262"]:c11(),["SharedCodec263"]:c12(),["SharedCodec2644"]:c13(),["SharedCodec3"]:c14(),["SharedCodec3171"]:c15(),["SharedCodec3172"]:c16(),["SharedCodec3188"]:c17(),["SharedCodec3189"]:c18(),["SharedCodec3271"]:c19(),["SharedCodec3272"]:c20(),["SharedCodec3274"]:c21(),["SharedCodec3275"]:c22(),["SharedCodec3276"]:c23(),["SharedCodec3277"]:c24(),["SharedCodec358"]:c25(),["SharedCodec359"]:c26(),["SharedCodec688"]:c27(),["SharedCodec689"]:c28(),["SharedCodec690"]:c29(),["SharedCodec691"]:c30(),["SharedCodec692"]:c31(),["SharedCodec693"]:c32(),["SubscriptionBillingScheduleRequest"]:c33(),["SubscriptionBillingStartRequest"]:c34(),["SubscriptionDeliveryDestinationRequest"]:c35(),["SubscriptionDeliveryRequest"]:c36(),["SubscriptionOfferLineItemRequest"]:c37(),["SubscriptionPlanChangeLineItemRequest"]:c38(),["SubscriptionPromotionRequest"]:c39(),["SubscriptionServiceLocationRequest"]:c40(),["SubscriptionTaxRequest"]:c41(),["SubscriptionTermsRequest"]:c42()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateSubscriptionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
