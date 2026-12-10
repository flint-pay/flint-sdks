import { d8867 as c0, d8868 as c2, d8874 as c4, d8870 as c5, d8871 as c6, d8875 as c13, d8872 as c42, d8873 as c43 } from '../descriptors/data/398.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8811 as c1 } from '../descriptors/data/395.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8862 as c3, d8857 as c21, d8858 as c22 } from '../descriptors/data/397.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d388 as c7 } from '../descriptors/data/22.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8646 as c8, d8647 as c9, d8648 as c10 } from '../descriptors/data/384.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9317 as c11, d9314 as c39, d9315 as c40, d9316 as c41 } from '../descriptors/data/422.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8505 as c12 } from '../descriptors/data/374.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11018 as c14, d11019 as c15, d11023 as c16, d11024 as c17 } from '../descriptors/data/520.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11028 as c18, d11029 as c19, d11034 as c20 } from '../descriptors/data/521.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11044 as c23 } from '../descriptors/data/522.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11049 as c24, d11050 as c25, d11053 as c26, d11054 as c27, d11055 as c28, d11056 as c29, d11057 as c30 } from '../descriptors/data/523.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11062 as c31 } from '../descriptors/data/524.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11063 as c32, d11064 as c33, d11065 as c34 } from '../descriptors/data/525.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8734 as c35 } from '../descriptors/data/390.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d11078 as c36, d11079 as c37, d11080 as c38 } from '../descriptors/data/526.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d388 as d388 } from '../descriptors/data/22.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d388;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutBuyerFieldsRequest"]:c0(),["CheckoutMarketingOptIn"]:c1(),["CheckoutPromotionConfigRequest"]:c2(),["CheckoutRedirectsRequest"]:c3(),["CheckoutTaxCalculationRequest"]:c4(),["CheckoutTaxConfigRequest"]:c5(),["CheckoutTipConfigRequest"]:c6(),["CreatePaymentLinkRequest"]:c7(),["ImageInputFile"]:c8(),["ImageInputSourceURL"]:c9(),["ImageRequest"]:c10(),["InventoryRoutingSourceRequest"]:c11(),["MoneyValue"]:c12(),["OrderLineItemTaxRequest"]:c13(),["PaymentLinkCustomFieldRequest"]:c14(),["PaymentLinkCustomTextConfig"]:c15(),["PaymentLinkEventConfigRequest"]:c16(),["PaymentLinkLegalConfig"]:c17(),["PaymentLinkLineItemRequest"]:c18(),["PaymentLinkPaymentConfig"]:c19(),["PaymentLinkThemeConfig"]:c20(),["PlatformFeeMoney"]:c21(),["PlatformFeeRuleRequest"]:c22(),["SharedCodec2373"]:c23(),["SharedCodec2378"]:c24(),["SharedCodec2379"]:c25(),["SharedCodec2398"]:c26(),["SharedCodec2399"]:c27(),["SharedCodec2400"]:c28(),["SharedCodec2401"]:c29(),["SharedCodec2402"]:c30(),["SharedCodec2409"]:c31(),["SharedCodec2410"]:c32(),["SharedCodec2411"]:c33(),["SharedCodec2412"]:c34(),["SharedCodec2599"]:c35(),["SharedCodec573"]:c36(),["SharedCodec574"]:c37(),["SharedCodec575"]:c38(),["SharedCodec632"]:c39(),["SharedCodec633"]:c40(),["SharedCodec634"]:c41(),["SharedCodec827"]:c42(),["SharedCodec828"]:c43()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreatePaymentLinkRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
