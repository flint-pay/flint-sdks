import { d8811 as c0, d8809 as c25, d8798 as c26, d8810 as c27 } from '../descriptors/data/393.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8931 as c1, d8932 as c7, d8938 as c10, d8934 as c11, d8935 as c12, d8939 as c18, d8930 as c20, d8936 as c44, d8937 as c45 } from '../descriptors/data/401.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8719 as c2, d8720 as c3, d8721 as c5, d8722 as c6, d8723 as c8, d8728 as c13, d8732 as c15 } from '../descriptors/data/388.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8876 as c4 } from '../descriptors/data/398.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8926 as c9, d8922 as c19, d8923 as c21, d8919 as c22, d8920 as c23, d8921 as c24, d8924 as c35, d8925 as c36 } from '../descriptors/data/400.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d280 as c14 } from '../descriptors/data/13.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8688 as c16 } from '../descriptors/data/386.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8552 as c17 } from '../descriptors/data/376.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8753 as c28, d8754 as c29, d8755 as c30, d8756 as c31, d8757 as c32, d8758 as c33, d8765 as c34, d8766 as c37, d8767 as c38, d8768 as c39 } from '../descriptors/data/390.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8771 as c40, d8772 as c41, d8775 as c42, d8776 as c43 } from '../descriptors/data/391.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d8788 as c46 } from '../descriptors/data/392.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { d280 as d280 } from '../descriptors/data/13.js?sdk=ae46117fe5d76970734d715366a244d3292c8a0a103096e185fa01b7651d1440';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d280;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["AddressRequest"]:c0(),["CheckoutBuyerFieldsRequest"]:c1(),["CheckoutCustomTextWriteConfig"]:c2(),["CheckoutLegalConfigRequest"]:c3(),["CheckoutMarketingOptIn"]:c4(),["CheckoutPaymentConfigRequest"]:c5(),["CheckoutPrefillRequest"]:c6(),["CheckoutPromotionConfigRequest"]:c7(),["CheckoutQuickPayItemRequest"]:c8(),["CheckoutRedirectsRequest"]:c9(),["CheckoutTaxCalculationRequest"]:c10(),["CheckoutTaxConfigRequest"]:c11(),["CheckoutTipConfigRequest"]:c12(),["CreateCheckoutSessionDiscount"]:c13(),["CreateCheckoutSessionQuickPay"]:c14(),["CustomFieldRequest"]:c15(),["MetadataRequest"]:c16(),["MoneyValue"]:c17(),["OrderLineItemTaxRequest"]:c18(),["PlatformFeeMoney"]:c19(),["PlatformFeeRequest"]:c20(),["PlatformFeeRuleRequest"]:c21(),["PromotionRefInputPromotionCode"]:c22(),["PromotionRefInputPromotionID"]:c23(),["PromotionRefRequest"]:c24(),["SharedCodec2"]:c25(),["SharedCodec2648"]:c26(),["SharedCodec3"]:c27(),["SharedCodec398"]:c28(),["SharedCodec399"]:c29(),["SharedCodec400"]:c30(),["SharedCodec401"]:c31(),["SharedCodec402"]:c32(),["SharedCodec403"]:c33(),["SharedCodec404"]:c34(),["SharedCodec405"]:c35(),["SharedCodec406"]:c36(),["SharedCodec407"]:c37(),["SharedCodec408"]:c38(),["SharedCodec409"]:c39(),["SharedCodec412"]:c40(),["SharedCodec413"]:c41(),["SharedCodec416"]:c42(),["SharedCodec417"]:c43(),["SharedCodec857"]:c44(),["SharedCodec858"]:c45(),["ThemeConfigRequest"]:c46()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateCheckoutSessionQuickPay(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
