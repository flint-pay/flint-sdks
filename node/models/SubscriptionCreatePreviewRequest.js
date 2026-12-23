import { d8796 as c0, d8794 as c6, d8795 as c10 } from '../descriptors/data/392.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9537 as c1 } from '../descriptors/data/434.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8673 as c2 } from '../descriptors/data/385.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8903 as c3, d8904 as c4, d8905 as c5 } from '../descriptors/data/399.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10590 as c7, d10592 as c33 } from '../descriptors/data/495.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8912 as c8, d8913 as c9, d8924 as c21, d8925 as c22, d8926 as c35 } from '../descriptors/data/400.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11904 as c11, d11905 as c12, d11906 as c15, d11907 as c16, d11908 as c17, d11909 as c18, d11910 as c19, d11911 as c20, d11912 as c23, d11913 as c24, d11914 as c25, d11915 as c26, d11916 as c27, d11917 as c28, d11918 as c29, d11919 as c30, d11920 as c34, d11921 as c36, d11922 as c37 } from '../descriptors/data/575.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10486 as c13, d10487 as c14, d10488 as c32 } from '../descriptors/data/489.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11901 as c31 } from '../descriptors/data/574.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11923 as c38, d11924 as c39 } from '../descriptors/data/576.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11901 as d11901 } from '../descriptors/data/574.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d11901;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["DeliverySelectionRecipientRequest"]:c1(),["MetadataRequest"]:c2(),["PromotionRefInputPromotionCode"]:c3(),["PromotionRefInputPromotionID"]:c4(),["PromotionRefRequest"]:c5(),["SharedCodec2"]:c6(),["SharedCodec200"]:c7(),["SharedCodec263"]:c8(),["SharedCodec264"]:c9(),["SharedCodec3"]:c10(),["SharedCodec3170"]:c11(),["SharedCodec3171"]:c12(),["SharedCodec3187"]:c13(),["SharedCodec3188"]:c14(),["SharedCodec3270"]:c15(),["SharedCodec3271"]:c16(),["SharedCodec3273"]:c17(),["SharedCodec3274"]:c18(),["SharedCodec3275"]:c19(),["SharedCodec3276"]:c20(),["SharedCodec359"]:c21(),["SharedCodec360"]:c22(),["SharedCodec690"]:c23(),["SharedCodec691"]:c24(),["SharedCodec692"]:c25(),["SharedCodec693"]:c26(),["SharedCodec694"]:c27(),["SharedCodec695"]:c28(),["SubscriptionBillingScheduleRequest"]:c29(),["SubscriptionBillingStartRequest"]:c30(),["SubscriptionCreatePreviewRequest"]:c31(),["SubscriptionDeliveryDestinationRequest"]:c32(),["SubscriptionDeliveryRequest"]:c33(),["SubscriptionOfferLineItemRequest"]:c34(),["SubscriptionPlanChangeLineItemRequest"]:c35(),["SubscriptionPromotionRequest"]:c36(),["SubscriptionServiceLocationRequest"]:c37(),["SubscriptionTaxRequest"]:c38(),["SubscriptionTermsRequest"]:c39()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeSubscriptionCreatePreviewRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
