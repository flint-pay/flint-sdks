import { d8796 as c0, d8794 as c16, d8783 as c17, d8795 as c18 } from '../descriptors/data/392.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8915 as c1, d8916 as c7, d8919 as c9, d8914 as c14, d8920 as c35, d8921 as c36 } from '../descriptors/data/400.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8704 as c2, d8705 as c3, d8706 as c5, d8707 as c6, d8717 as c11 } from '../descriptors/data/387.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8861 as c4 } from '../descriptors/data/397.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8910 as c8, d8907 as c15, d8908 as c26, d8909 as c27 } from '../descriptors/data/399.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d276 as c10 } from '../descriptors/data/13.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8673 as c12 } from '../descriptors/data/385.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c13 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8738 as c19, d8739 as c20, d8740 as c21, d8741 as c22, d8742 as c23, d8743 as c24, d8750 as c25, d8751 as c28, d8752 as c29, d8753 as c30 } from '../descriptors/data/389.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8756 as c31, d8757 as c32, d8758 as c33, d8759 as c34 } from '../descriptors/data/390.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8773 as c37 } from '../descriptors/data/391.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d276 as d276 } from '../descriptors/data/13.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d276;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CheckoutBuyerFieldsRequest"]:c1(),["CheckoutCustomTextWriteConfig"]:c2(),["CheckoutLegalConfigRequest"]:c3(),["CheckoutMarketingOptIn"]:c4(),["CheckoutPaymentConfigRequest"]:c5(),["CheckoutPrefillRequest"]:c6(),["CheckoutPromotionConfigRequest"]:c7(),["CheckoutRedirectsRequest"]:c8(),["CheckoutTipConfigRequest"]:c9(),["CreateCheckoutSessionOrder"]:c10(),["CustomFieldRequest"]:c11(),["MetadataRequest"]:c12(),["MoneyValue"]:c13(),["PlatformFeeRequest"]:c14(),["PlatformFeeRuleRequest"]:c15(),["SharedCodec2"]:c16(),["SharedCodec2643"]:c17(),["SharedCodec3"]:c18(),["SharedCodec397"]:c19(),["SharedCodec398"]:c20(),["SharedCodec399"]:c21(),["SharedCodec400"]:c22(),["SharedCodec401"]:c23(),["SharedCodec402"]:c24(),["SharedCodec403"]:c25(),["SharedCodec404"]:c26(),["SharedCodec405"]:c27(),["SharedCodec406"]:c28(),["SharedCodec407"]:c29(),["SharedCodec408"]:c30(),["SharedCodec411"]:c31(),["SharedCodec412"]:c32(),["SharedCodec413"]:c33(),["SharedCodec414"]:c34(),["SharedCodec857"]:c35(),["SharedCodec858"]:c36(),["ThemeConfigRequest"]:c37()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCheckoutSessionOrder(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
