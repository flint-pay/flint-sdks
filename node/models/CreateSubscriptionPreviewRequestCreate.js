import { d8796 as c0, d8794 as c8, d8795 as c11 } from '../descriptors/data/392.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d461 as c1 } from '../descriptors/data/28.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9539 as c2 } from '../descriptors/data/434.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8673 as c3 } from '../descriptors/data/385.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8903 as c4, d8904 as c5, d8905 as c6 } from '../descriptors/data/399.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10591 as c7, d10593 as c34 } from '../descriptors/data/496.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8912 as c9, d8913 as c10, d8924 as c22, d8925 as c23, d8926 as c36 } from '../descriptors/data/400.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11905 as c12, d11906 as c13, d11907 as c16, d11908 as c17, d11909 as c18, d11910 as c19, d11911 as c20, d11912 as c21, d11913 as c24, d11914 as c25, d11915 as c26, d11916 as c27, d11917 as c28, d11918 as c29, d11919 as c30, d11920 as c31, d11921 as c35, d11922 as c37, d11923 as c38 } from '../descriptors/data/576.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10487 as c14, d10488 as c15, d10489 as c33 } from '../descriptors/data/490.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11902 as c32 } from '../descriptors/data/575.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11924 as c39, d11925 as c40 } from '../descriptors/data/577.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d461 as d461 } from '../descriptors/data/28.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d461;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateSubscriptionPreviewRequestCreate"]:c1(),["DeliverySelectionRecipientRequest"]:c2(),["MetadataRequest"]:c3(),["PromotionRefInputPromotionCode"]:c4(),["PromotionRefInputPromotionID"]:c5(),["PromotionRefRequest"]:c6(),["SharedCodec199"]:c7(),["SharedCodec2"]:c8(),["SharedCodec262"]:c9(),["SharedCodec263"]:c10(),["SharedCodec3"]:c11(),["SharedCodec3171"]:c12(),["SharedCodec3172"]:c13(),["SharedCodec3188"]:c14(),["SharedCodec3189"]:c15(),["SharedCodec3271"]:c16(),["SharedCodec3272"]:c17(),["SharedCodec3274"]:c18(),["SharedCodec3275"]:c19(),["SharedCodec3276"]:c20(),["SharedCodec3277"]:c21(),["SharedCodec358"]:c22(),["SharedCodec359"]:c23(),["SharedCodec688"]:c24(),["SharedCodec689"]:c25(),["SharedCodec690"]:c26(),["SharedCodec691"]:c27(),["SharedCodec692"]:c28(),["SharedCodec693"]:c29(),["SubscriptionBillingScheduleRequest"]:c30(),["SubscriptionBillingStartRequest"]:c31(),["SubscriptionCreatePreviewRequest"]:c32(),["SubscriptionDeliveryDestinationRequest"]:c33(),["SubscriptionDeliveryRequest"]:c34(),["SubscriptionOfferLineItemRequest"]:c35(),["SubscriptionPlanChangeLineItemRequest"]:c36(),["SubscriptionPromotionRequest"]:c37(),["SubscriptionServiceLocationRequest"]:c38(),["SubscriptionTaxRequest"]:c39(),["SubscriptionTermsRequest"]:c40()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateSubscriptionPreviewRequestCreate(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
