import { d8915 as c0, d8916 as c2, d8922 as c4, d8918 as c5, d8919 as c6, d8923 as c13, d8920 as c42, d8921 as c43 } from '../descriptors/data/400.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8861 as c1 } from '../descriptors/data/397.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8910 as c3, d8907 as c21, d8906 as c34 } from '../descriptors/data/399.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d396 as c7 } from '../descriptors/data/22.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8682 as c8, d8683 as c9 } from '../descriptors/data/385.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8684 as c10 } from '../descriptors/data/386.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9366 as c11, d9363 as c39, d9364 as c40, d9365 as c41 } from '../descriptors/data/424.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c12 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11077 as c14, d11078 as c15, d11082 as c16, d11083 as c17 } from '../descriptors/data/523.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11087 as c18, d11088 as c19, d11093 as c20 } from '../descriptors/data/524.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11104 as c22, d11109 as c23, d11110 as c24 } from '../descriptors/data/526.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11113 as c25, d11114 as c26, d11115 as c27, d11116 as c28, d11117 as c29 } from '../descriptors/data/527.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11122 as c30, d11123 as c31, d11124 as c32, d11125 as c33 } from '../descriptors/data/528.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8783 as c35 } from '../descriptors/data/392.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11138 as c36, d11139 as c37, d11140 as c38 } from '../descriptors/data/529.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d396 as d396 } from '../descriptors/data/22.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d396;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutBuyerFieldsRequest"]:c0(),["CheckoutMarketingOptIn"]:c1(),["CheckoutPromotionConfigRequest"]:c2(),["CheckoutRedirectsRequest"]:c3(),["CheckoutTaxCalculationRequest"]:c4(),["CheckoutTaxConfigRequest"]:c5(),["CheckoutTipConfigRequest"]:c6(),["CreatePaymentLinkRequest"]:c7(),["ImageInputFile"]:c8(),["ImageInputSourceURL"]:c9(),["ImageRequest"]:c10(),["InventoryRoutingSourceRequest"]:c11(),["MoneyValue"]:c12(),["OrderLineItemTaxRequest"]:c13(),["PaymentLinkCustomFieldRequest"]:c14(),["PaymentLinkCustomTextConfig"]:c15(),["PaymentLinkEventConfigRequest"]:c16(),["PaymentLinkLegalConfig"]:c17(),["PaymentLinkLineItemRequest"]:c18(),["PaymentLinkPaymentConfig"]:c19(),["PaymentLinkThemeConfig"]:c20(),["PlatformFeeRuleRequest"]:c21(),["SharedCodec2419"]:c22(),["SharedCodec2424"]:c23(),["SharedCodec2425"]:c24(),["SharedCodec2444"]:c25(),["SharedCodec2445"]:c26(),["SharedCodec2446"]:c27(),["SharedCodec2447"]:c28(),["SharedCodec2448"]:c29(),["SharedCodec2455"]:c30(),["SharedCodec2456"]:c31(),["SharedCodec2457"]:c32(),["SharedCodec2458"]:c33(),["SharedCodec246"]:c34(),["SharedCodec2644"]:c35(),["SharedCodec598"]:c36(),["SharedCodec599"]:c37(),["SharedCodec600"]:c38(),["SharedCodec660"]:c39(),["SharedCodec661"]:c40(),["SharedCodec662"]:c41(),["SharedCodec855"]:c42(),["SharedCodec856"]:c43()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreatePaymentLinkRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
