import { d8783 as c0, d8781 as c17, d8782 as c19 } from '../descriptors/data/393.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8902 as c1, d8903 as c7, d8906 as c9, d8901 as c15, d8907 as c36, d8908 as c37 } from '../descriptors/data/400.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8691 as c2, d8692 as c3 } from '../descriptors/data/386.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8847 as c4 } from '../descriptors/data/397.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8693 as c5, d8694 as c6, d8704 as c11 } from '../descriptors/data/387.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8897 as c8, d8893 as c14, d8894 as c16, d8895 as c27, d8896 as c28 } from '../descriptors/data/399.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d270 as c10 } from '../descriptors/data/13.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8660 as c12 } from '../descriptors/data/385.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c13 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8770 as c18 } from '../descriptors/data/392.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8724 as c20, d8725 as c21, d8726 as c22, d8727 as c23, d8728 as c24, d8729 as c25, d8730 as c26, d8731 as c29, d8732 as c30, d8733 as c31, d8737 as c32, d8738 as c33, d8739 as c34 } from '../descriptors/data/389.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8740 as c35 } from '../descriptors/data/390.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8760 as c38 } from '../descriptors/data/391.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d270 as d270 } from '../descriptors/data/13.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d270;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CheckoutBuyerFieldsRequest"]:c1(),["CheckoutCustomTextWriteConfig"]:c2(),["CheckoutLegalConfigRequest"]:c3(),["CheckoutMarketingOptIn"]:c4(),["CheckoutPaymentConfigRequest"]:c5(),["CheckoutPrefillRequest"]:c6(),["CheckoutPromotionConfigRequest"]:c7(),["CheckoutRedirectsRequest"]:c8(),["CheckoutTipConfigRequest"]:c9(),["CreateCheckoutSessionOrder"]:c10(),["CustomFieldRequest"]:c11(),["MetadataRequest"]:c12(),["MoneyValue"]:c13(),["PlatformFeeMoney"]:c14(),["PlatformFeeRequest"]:c15(),["PlatformFeeRuleRequest"]:c16(),["SharedCodec2"]:c17(),["SharedCodec2614"]:c18(),["SharedCodec3"]:c19(),["SharedCodec379"]:c20(),["SharedCodec380"]:c21(),["SharedCodec381"]:c22(),["SharedCodec382"]:c23(),["SharedCodec383"]:c24(),["SharedCodec384"]:c25(),["SharedCodec385"]:c26(),["SharedCodec386"]:c27(),["SharedCodec387"]:c28(),["SharedCodec388"]:c29(),["SharedCodec389"]:c30(),["SharedCodec390"]:c31(),["SharedCodec393"]:c32(),["SharedCodec394"]:c33(),["SharedCodec395"]:c34(),["SharedCodec396"]:c35(),["SharedCodec839"]:c36(),["SharedCodec840"]:c37(),["ThemeConfigRequest"]:c38()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCheckoutSessionOrder(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
