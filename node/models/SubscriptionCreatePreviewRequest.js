import { d8796 as c0, d8794 as c7, d8795 as c10 } from '../descriptors/data/392.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9539 as c1 } from '../descriptors/data/434.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8673 as c2 } from '../descriptors/data/385.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8903 as c3, d8904 as c4, d8905 as c5 } from '../descriptors/data/399.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10591 as c6, d10593 as c33 } from '../descriptors/data/496.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8912 as c8, d8913 as c9, d8924 as c21, d8925 as c22, d8926 as c35 } from '../descriptors/data/400.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11905 as c11, d11906 as c12, d11907 as c15, d11908 as c16, d11909 as c17, d11910 as c18, d11911 as c19, d11912 as c20, d11913 as c23, d11914 as c24, d11915 as c25, d11916 as c26, d11917 as c27, d11918 as c28, d11919 as c29, d11920 as c30, d11921 as c34, d11922 as c36, d11923 as c37 } from '../descriptors/data/576.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10487 as c13, d10488 as c14, d10489 as c32 } from '../descriptors/data/490.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11902 as c31 } from '../descriptors/data/575.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11924 as c38, d11925 as c39 } from '../descriptors/data/577.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11902 as d11902 } from '../descriptors/data/575.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11902;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["DeliverySelectionRecipientRequest"]:c1(),["MetadataRequest"]:c2(),["PromotionRefInputPromotionCode"]:c3(),["PromotionRefInputPromotionID"]:c4(),["PromotionRefRequest"]:c5(),["SharedCodec199"]:c6(),["SharedCodec2"]:c7(),["SharedCodec262"]:c8(),["SharedCodec263"]:c9(),["SharedCodec3"]:c10(),["SharedCodec3171"]:c11(),["SharedCodec3172"]:c12(),["SharedCodec3188"]:c13(),["SharedCodec3189"]:c14(),["SharedCodec3271"]:c15(),["SharedCodec3272"]:c16(),["SharedCodec3274"]:c17(),["SharedCodec3275"]:c18(),["SharedCodec3276"]:c19(),["SharedCodec3277"]:c20(),["SharedCodec358"]:c21(),["SharedCodec359"]:c22(),["SharedCodec688"]:c23(),["SharedCodec689"]:c24(),["SharedCodec690"]:c25(),["SharedCodec691"]:c26(),["SharedCodec692"]:c27(),["SharedCodec693"]:c28(),["SubscriptionBillingScheduleRequest"]:c29(),["SubscriptionBillingStartRequest"]:c30(),["SubscriptionCreatePreviewRequest"]:c31(),["SubscriptionDeliveryDestinationRequest"]:c32(),["SubscriptionDeliveryRequest"]:c33(),["SubscriptionOfferLineItemRequest"]:c34(),["SubscriptionPlanChangeLineItemRequest"]:c35(),["SubscriptionPromotionRequest"]:c36(),["SubscriptionServiceLocationRequest"]:c37(),["SubscriptionTaxRequest"]:c38(),["SubscriptionTermsRequest"]:c39()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSubscriptionCreatePreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
