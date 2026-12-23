import { d8796 as c0, d8794 as c24, d8783 as c26, d8795 as c27 } from '../descriptors/data/392.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8915 as c1, d8916 as c7, d8922 as c10, d8918 as c11, d8919 as c12, d8923 as c18, d8914 as c19, d8920 as c44, d8921 as c45 } from '../descriptors/data/400.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8704 as c2, d8705 as c3, d8706 as c5, d8707 as c6, d8708 as c8, d8713 as c13, d8717 as c15 } from '../descriptors/data/387.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8861 as c4 } from '../descriptors/data/397.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8910 as c9, d8907 as c20, d8903 as c21, d8904 as c22, d8905 as c23, d8906 as c25, d8908 as c35, d8909 as c36 } from '../descriptors/data/399.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d278 as c14 } from '../descriptors/data/13.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8673 as c16 } from '../descriptors/data/385.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c17 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8738 as c28, d8739 as c29, d8740 as c30, d8741 as c31, d8742 as c32, d8743 as c33, d8750 as c34, d8751 as c37, d8752 as c38, d8753 as c39 } from '../descriptors/data/389.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8756 as c40, d8757 as c41, d8760 as c42, d8761 as c43 } from '../descriptors/data/390.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8773 as c46 } from '../descriptors/data/391.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d278 as d278 } from '../descriptors/data/13.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d278;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CheckoutBuyerFieldsRequest"]:c1(),["CheckoutCustomTextWriteConfig"]:c2(),["CheckoutLegalConfigRequest"]:c3(),["CheckoutMarketingOptIn"]:c4(),["CheckoutPaymentConfigRequest"]:c5(),["CheckoutPrefillRequest"]:c6(),["CheckoutPromotionConfigRequest"]:c7(),["CheckoutQuickPayItemRequest"]:c8(),["CheckoutRedirectsRequest"]:c9(),["CheckoutTaxCalculationRequest"]:c10(),["CheckoutTaxConfigRequest"]:c11(),["CheckoutTipConfigRequest"]:c12(),["CreateCheckoutSessionDiscount"]:c13(),["CreateCheckoutSessionQuickPay"]:c14(),["CustomFieldRequest"]:c15(),["MetadataRequest"]:c16(),["MoneyValue"]:c17(),["OrderLineItemTaxRequest"]:c18(),["PlatformFeeRequest"]:c19(),["PlatformFeeRuleRequest"]:c20(),["PromotionRefInputPromotionCode"]:c21(),["PromotionRefInputPromotionID"]:c22(),["PromotionRefRequest"]:c23(),["SharedCodec2"]:c24(),["SharedCodec247"]:c25(),["SharedCodec2643"]:c26(),["SharedCodec3"]:c27(),["SharedCodec397"]:c28(),["SharedCodec398"]:c29(),["SharedCodec399"]:c30(),["SharedCodec400"]:c31(),["SharedCodec401"]:c32(),["SharedCodec402"]:c33(),["SharedCodec403"]:c34(),["SharedCodec404"]:c35(),["SharedCodec405"]:c36(),["SharedCodec406"]:c37(),["SharedCodec407"]:c38(),["SharedCodec408"]:c39(),["SharedCodec411"]:c40(),["SharedCodec412"]:c41(),["SharedCodec415"]:c42(),["SharedCodec416"]:c43(),["SharedCodec857"]:c44(),["SharedCodec858"]:c45(),["ThemeConfigRequest"]:c46()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCheckoutSessionQuickPay(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
