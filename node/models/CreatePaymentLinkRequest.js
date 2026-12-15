import { d8902 as c0, d8903 as c2, d8909 as c4, d8905 as c5, d8906 as c6, d8910 as c13, d8907 as c42, d8908 as c43 } from '../descriptors/data/400.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8847 as c1 } from '../descriptors/data/397.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8897 as c3, d8893 as c21, d8894 as c22 } from '../descriptors/data/399.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d390 as c7 } from '../descriptors/data/22.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8671 as c8, d8672 as c9, d8673 as c10 } from '../descriptors/data/385.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9352 as c11, d9349 as c39, d9350 as c40, d9351 as c41 } from '../descriptors/data/424.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c12 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11062 as c14, d11063 as c15, d11067 as c16, d11068 as c17 } from '../descriptors/data/523.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11072 as c18, d11073 as c19, d11078 as c20 } from '../descriptors/data/524.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11088 as c23 } from '../descriptors/data/525.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11093 as c24, d11094 as c25, d11097 as c26, d11098 as c27, d11099 as c28, d11100 as c29, d11101 as c30 } from '../descriptors/data/526.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11106 as c31 } from '../descriptors/data/527.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11107 as c32, d11108 as c33, d11109 as c34 } from '../descriptors/data/528.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8770 as c35 } from '../descriptors/data/392.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11122 as c36, d11123 as c37, d11124 as c38 } from '../descriptors/data/529.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d390 as d390 } from '../descriptors/data/22.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d390;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutBuyerFieldsRequest"]:c0(),["CheckoutMarketingOptIn"]:c1(),["CheckoutPromotionConfigRequest"]:c2(),["CheckoutRedirectsRequest"]:c3(),["CheckoutTaxCalculationRequest"]:c4(),["CheckoutTaxConfigRequest"]:c5(),["CheckoutTipConfigRequest"]:c6(),["CreatePaymentLinkRequest"]:c7(),["ImageInputFile"]:c8(),["ImageInputSourceURL"]:c9(),["ImageRequest"]:c10(),["InventoryRoutingSourceRequest"]:c11(),["MoneyValue"]:c12(),["OrderLineItemTaxRequest"]:c13(),["PaymentLinkCustomFieldRequest"]:c14(),["PaymentLinkCustomTextConfig"]:c15(),["PaymentLinkEventConfigRequest"]:c16(),["PaymentLinkLegalConfig"]:c17(),["PaymentLinkLineItemRequest"]:c18(),["PaymentLinkPaymentConfig"]:c19(),["PaymentLinkThemeConfig"]:c20(),["PlatformFeeMoney"]:c21(),["PlatformFeeRuleRequest"]:c22(),["SharedCodec2388"]:c23(),["SharedCodec2393"]:c24(),["SharedCodec2394"]:c25(),["SharedCodec2413"]:c26(),["SharedCodec2414"]:c27(),["SharedCodec2415"]:c28(),["SharedCodec2416"]:c29(),["SharedCodec2417"]:c30(),["SharedCodec2424"]:c31(),["SharedCodec2425"]:c32(),["SharedCodec2426"]:c33(),["SharedCodec2427"]:c34(),["SharedCodec2614"]:c35(),["SharedCodec582"]:c36(),["SharedCodec583"]:c37(),["SharedCodec584"]:c38(),["SharedCodec644"]:c39(),["SharedCodec645"]:c40(),["SharedCodec646"]:c41(),["SharedCodec839"]:c42(),["SharedCodec840"]:c43()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreatePaymentLinkRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
