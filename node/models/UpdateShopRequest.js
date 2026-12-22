import { d11146 as c0 } from '../descriptors/data/529.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8922 as c1 } from '../descriptors/data/400.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8682 as c2, d8683 as c3, d8674 as c7 } from '../descriptors/data/385.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c4 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11807 as c5, d11808 as c6, d11811 as c10, d11812 as c11, d11813 as c12, d11814 as c13, d11815 as c14 } from '../descriptors/data/569.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8793 as c8 } from '../descriptors/data/392.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11161 as c9 } from '../descriptors/data/530.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11827 as c15, d11828 as c16, d11829 as c24, d11830 as c25, d11832 as c26, d11833 as c27, d11834 as c28 } from '../descriptors/data/570.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10623 as c17, d10624 as c18 } from '../descriptors/data/498.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11746 as c19, d11747 as c20 } from '../descriptors/data/565.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9363 as c21, d9364 as c22, d9365 as c23 } from '../descriptors/data/424.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11835 as c29, d11836 as c30, d11837 as c31, d11838 as c32, d11839 as c33, d11840 as c34, d11843 as c35 } from '../descriptors/data/571.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8410 as c36 } from '../descriptors/data/359.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8410 as d8410 } from '../descriptors/data/359.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8410;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutMarketingOptInPatchRequest"]:c0(),["CheckoutTaxCalculationRequest"]:c1(),["ImageInputFile"]:c2(),["ImageInputSourceURL"]:c3(),["MoneyValue"]:c4(),["SharedCodec3120"]:c5(),["SharedCodec3121"]:c6(),["SharedCodec3358"]:c7(),["SharedCodec3361"]:c8(),["SharedCodec3450"]:c9(),["SharedCodec3501"]:c10(),["SharedCodec3502"]:c11(),["SharedCodec3503"]:c12(),["SharedCodec3504"]:c13(),["SharedCodec3505"]:c14(),["SharedCodec654"]:c15(),["SharedCodec655"]:c16(),["SharedCodec656"]:c17(),["SharedCodec657"]:c18(),["SharedCodec658"]:c19(),["SharedCodec659"]:c20(),["SharedCodec660"]:c21(),["SharedCodec661"]:c22(),["SharedCodec662"]:c23(),["SharedCodec663"]:c24(),["SharedCodec664"]:c25(),["SharedCodec666"]:c26(),["SharedCodec667"]:c27(),["SharedCodec668"]:c28(),["SharedCodec669"]:c29(),["SharedCodec670"]:c30(),["SharedCodec671"]:c31(),["SharedCodec672"]:c32(),["SharedCodec673"]:c33(),["SharedCodec674"]:c34(),["ShopListingPatchRequest"]:c35(),["UpdateShopRequest"]:c36()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateShopRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
