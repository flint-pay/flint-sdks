import { d8796 as c0, d8794 as c7, d8795 as c11 } from '../descriptors/data/392.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d461 as c1 } from '../descriptors/data/28.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9537 as c2 } from '../descriptors/data/434.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8673 as c3 } from '../descriptors/data/385.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8903 as c4, d8904 as c5, d8905 as c6 } from '../descriptors/data/399.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10590 as c8, d10592 as c34 } from '../descriptors/data/495.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8912 as c9, d8913 as c10, d8924 as c22, d8925 as c23, d8926 as c36 } from '../descriptors/data/400.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11904 as c12, d11905 as c13, d11906 as c16, d11907 as c17, d11908 as c18, d11909 as c19, d11910 as c20, d11911 as c21, d11912 as c24, d11913 as c25, d11914 as c26, d11915 as c27, d11916 as c28, d11917 as c29, d11918 as c30, d11919 as c31, d11920 as c35, d11921 as c37, d11922 as c38 } from '../descriptors/data/575.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10486 as c14, d10487 as c15, d10488 as c33 } from '../descriptors/data/489.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11901 as c32 } from '../descriptors/data/574.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11923 as c39, d11924 as c40 } from '../descriptors/data/576.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d461 as d461 } from '../descriptors/data/28.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d461;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateSubscriptionPreviewRequestCreate"]:c1(),["DeliverySelectionRecipientRequest"]:c2(),["MetadataRequest"]:c3(),["PromotionRefInputPromotionCode"]:c4(),["PromotionRefInputPromotionID"]:c5(),["PromotionRefRequest"]:c6(),["SharedCodec2"]:c7(),["SharedCodec200"]:c8(),["SharedCodec263"]:c9(),["SharedCodec264"]:c10(),["SharedCodec3"]:c11(),["SharedCodec3170"]:c12(),["SharedCodec3171"]:c13(),["SharedCodec3187"]:c14(),["SharedCodec3188"]:c15(),["SharedCodec3270"]:c16(),["SharedCodec3271"]:c17(),["SharedCodec3273"]:c18(),["SharedCodec3274"]:c19(),["SharedCodec3275"]:c20(),["SharedCodec3276"]:c21(),["SharedCodec359"]:c22(),["SharedCodec360"]:c23(),["SharedCodec690"]:c24(),["SharedCodec691"]:c25(),["SharedCodec692"]:c26(),["SharedCodec693"]:c27(),["SharedCodec694"]:c28(),["SharedCodec695"]:c29(),["SubscriptionBillingScheduleRequest"]:c30(),["SubscriptionBillingStartRequest"]:c31(),["SubscriptionCreatePreviewRequest"]:c32(),["SubscriptionDeliveryDestinationRequest"]:c33(),["SubscriptionDeliveryRequest"]:c34(),["SubscriptionOfferLineItemRequest"]:c35(),["SubscriptionPlanChangeLineItemRequest"]:c36(),["SubscriptionPromotionRequest"]:c37(),["SubscriptionServiceLocationRequest"]:c38(),["SubscriptionTaxRequest"]:c39(),["SubscriptionTermsRequest"]:c40()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateSubscriptionPreviewRequestCreate(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
