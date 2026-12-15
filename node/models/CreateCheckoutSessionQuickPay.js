import { d8783 as c0, d8781 as c25, d8782 as c27 } from '../descriptors/data/393.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8902 as c1, d8903 as c7, d8909 as c10, d8905 as c11, d8906 as c12, d8910 as c18, d8901 as c20, d8907 as c44, d8908 as c45 } from '../descriptors/data/400.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8691 as c2, d8692 as c3 } from '../descriptors/data/386.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8847 as c4 } from '../descriptors/data/397.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8693 as c5, d8694 as c6, d8695 as c8, d8700 as c13, d8704 as c15 } from '../descriptors/data/387.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8897 as c9, d8893 as c19, d8894 as c21, d8890 as c22, d8891 as c23, d8892 as c24, d8895 as c35, d8896 as c36 } from '../descriptors/data/399.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d272 as c14 } from '../descriptors/data/13.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8660 as c16 } from '../descriptors/data/385.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c17 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8770 as c26 } from '../descriptors/data/392.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8724 as c28, d8725 as c29, d8726 as c30, d8727 as c31, d8728 as c32, d8729 as c33, d8730 as c34, d8731 as c37, d8732 as c38, d8733 as c39, d8737 as c40, d8738 as c41 } from '../descriptors/data/389.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8741 as c42, d8742 as c43 } from '../descriptors/data/390.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8760 as c46 } from '../descriptors/data/391.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d272 as d272 } from '../descriptors/data/13.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d272;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CheckoutBuyerFieldsRequest"]:c1(),["CheckoutCustomTextWriteConfig"]:c2(),["CheckoutLegalConfigRequest"]:c3(),["CheckoutMarketingOptIn"]:c4(),["CheckoutPaymentConfigRequest"]:c5(),["CheckoutPrefillRequest"]:c6(),["CheckoutPromotionConfigRequest"]:c7(),["CheckoutQuickPayItemRequest"]:c8(),["CheckoutRedirectsRequest"]:c9(),["CheckoutTaxCalculationRequest"]:c10(),["CheckoutTaxConfigRequest"]:c11(),["CheckoutTipConfigRequest"]:c12(),["CreateCheckoutSessionDiscount"]:c13(),["CreateCheckoutSessionQuickPay"]:c14(),["CustomFieldRequest"]:c15(),["MetadataRequest"]:c16(),["MoneyValue"]:c17(),["OrderLineItemTaxRequest"]:c18(),["PlatformFeeMoney"]:c19(),["PlatformFeeRequest"]:c20(),["PlatformFeeRuleRequest"]:c21(),["PromotionRefInputPromotionCode"]:c22(),["PromotionRefInputPromotionID"]:c23(),["PromotionRefRequest"]:c24(),["SharedCodec2"]:c25(),["SharedCodec2614"]:c26(),["SharedCodec3"]:c27(),["SharedCodec379"]:c28(),["SharedCodec380"]:c29(),["SharedCodec381"]:c30(),["SharedCodec382"]:c31(),["SharedCodec383"]:c32(),["SharedCodec384"]:c33(),["SharedCodec385"]:c34(),["SharedCodec386"]:c35(),["SharedCodec387"]:c36(),["SharedCodec388"]:c37(),["SharedCodec389"]:c38(),["SharedCodec390"]:c39(),["SharedCodec393"]:c40(),["SharedCodec394"]:c41(),["SharedCodec397"]:c42(),["SharedCodec398"]:c43(),["SharedCodec839"]:c44(),["SharedCodec840"]:c45(),["ThemeConfigRequest"]:c46()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCheckoutSessionQuickPay(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
