import { d8861 as c0 } from '../descriptors/data/397.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8922 as c1 } from '../descriptors/data/400.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d451 as c2 } from '../descriptors/data/27.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8682 as c3, d8683 as c4, d8673 as c5 } from '../descriptors/data/385.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d8537 as c6 } from '../descriptors/data/375.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11809 as c7, d11810 as c8 } from '../descriptors/data/569.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11825 as c9, d11826 as c10, d11827 as c11, d11828 as c12, d11829 as c20, d11830 as c21, d11831 as c22, d11832 as c23, d11833 as c24, d11834 as c25 } from '../descriptors/data/570.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d10623 as c13, d10624 as c14 } from '../descriptors/data/498.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11746 as c15, d11747 as c16 } from '../descriptors/data/565.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9363 as c17, d9364 as c18, d9365 as c19 } from '../descriptors/data/424.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d11835 as c26, d11836 as c27, d11837 as c28, d11838 as c29, d11839 as c30, d11840 as c31, d11844 as c32 } from '../descriptors/data/571.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d451 as d451 } from '../descriptors/data/27.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d451;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutMarketingOptIn"]:c0(),["CheckoutTaxCalculationRequest"]:c1(),["CreateShopRequest"]:c2(),["ImageInputFile"]:c3(),["ImageInputSourceURL"]:c4(),["MetadataRequest"]:c5(),["MoneyValue"]:c6(),["SharedCodec3122"]:c7(),["SharedCodec3123"]:c8(),["SharedCodec652"]:c9(),["SharedCodec653"]:c10(),["SharedCodec654"]:c11(),["SharedCodec655"]:c12(),["SharedCodec656"]:c13(),["SharedCodec657"]:c14(),["SharedCodec658"]:c15(),["SharedCodec659"]:c16(),["SharedCodec660"]:c17(),["SharedCodec661"]:c18(),["SharedCodec662"]:c19(),["SharedCodec663"]:c20(),["SharedCodec664"]:c21(),["SharedCodec665"]:c22(),["SharedCodec666"]:c23(),["SharedCodec667"]:c24(),["SharedCodec668"]:c25(),["SharedCodec669"]:c26(),["SharedCodec670"]:c27(),["SharedCodec671"]:c28(),["SharedCodec672"]:c29(),["SharedCodec673"]:c30(),["SharedCodec674"]:c31(),["ShopListingRequest"]:c32()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateShopRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
