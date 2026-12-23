import { d8796 as c0, d8794 as c9, d8783 as c13, d8795 as c14 } from '../descriptors/data/392.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d468 as c1 } from '../descriptors/data/28.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9537 as c2 } from '../descriptors/data/434.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8673 as c3 } from '../descriptors/data/385.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c4 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8907 as c5, d8903 as c6, d8904 as c7, d8905 as c8 } from '../descriptors/data/399.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10590 as c10, d10592 as c36 } from '../descriptors/data/495.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8912 as c11, d8913 as c12, d8924 as c25, d8925 as c26, d8926 as c38 } from '../descriptors/data/400.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11904 as c15, d11905 as c16, d11906 as c19, d11907 as c20, d11908 as c21, d11909 as c22, d11910 as c23, d11911 as c24, d11912 as c27, d11913 as c28, d11914 as c29, d11915 as c30, d11916 as c31, d11917 as c32, d11918 as c33, d11919 as c34, d11920 as c37, d11921 as c39, d11922 as c40 } from '../descriptors/data/575.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10486 as c17, d10487 as c18, d10488 as c35 } from '../descriptors/data/489.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11923 as c41, d11924 as c42 } from '../descriptors/data/576.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d468 as d468 } from '../descriptors/data/28.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d468;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CreateSubscriptionRequest"]:c1(),["DeliverySelectionRecipientRequest"]:c2(),["MetadataRequest"]:c3(),["MoneyValue"]:c4(),["PlatformFeeRuleRequest"]:c5(),["PromotionRefInputPromotionCode"]:c6(),["PromotionRefInputPromotionID"]:c7(),["PromotionRefRequest"]:c8(),["SharedCodec2"]:c9(),["SharedCodec200"]:c10(),["SharedCodec263"]:c11(),["SharedCodec264"]:c12(),["SharedCodec2643"]:c13(),["SharedCodec3"]:c14(),["SharedCodec3170"]:c15(),["SharedCodec3171"]:c16(),["SharedCodec3187"]:c17(),["SharedCodec3188"]:c18(),["SharedCodec3270"]:c19(),["SharedCodec3271"]:c20(),["SharedCodec3273"]:c21(),["SharedCodec3274"]:c22(),["SharedCodec3275"]:c23(),["SharedCodec3276"]:c24(),["SharedCodec359"]:c25(),["SharedCodec360"]:c26(),["SharedCodec690"]:c27(),["SharedCodec691"]:c28(),["SharedCodec692"]:c29(),["SharedCodec693"]:c30(),["SharedCodec694"]:c31(),["SharedCodec695"]:c32(),["SubscriptionBillingScheduleRequest"]:c33(),["SubscriptionBillingStartRequest"]:c34(),["SubscriptionDeliveryDestinationRequest"]:c35(),["SubscriptionDeliveryRequest"]:c36(),["SubscriptionOfferLineItemRequest"]:c37(),["SubscriptionPlanChangeLineItemRequest"]:c38(),["SubscriptionPromotionRequest"]:c39(),["SubscriptionServiceLocationRequest"]:c40(),["SubscriptionTaxRequest"]:c41(),["SubscriptionTermsRequest"]:c42()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateSubscriptionRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
