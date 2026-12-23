import { d8861 as c0 } from '../descriptors/data/397.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8922 as c1 } from '../descriptors/data/400.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d451 as c2 } from '../descriptors/data/27.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8682 as c3, d8683 as c4, d8673 as c5 } from '../descriptors/data/385.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c6 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11808 as c7, d11809 as c8 } from '../descriptors/data/568.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11824 as c9, d11825 as c10, d11826 as c11, d11827 as c12, d11828 as c20, d11829 as c21, d11830 as c22, d11831 as c23, d11832 as c24 } from '../descriptors/data/569.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10622 as c13, d10623 as c14 } from '../descriptors/data/497.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11745 as c15, d11746 as c16 } from '../descriptors/data/564.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9363 as c17, d9364 as c18, d9365 as c19 } from '../descriptors/data/424.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11833 as c25, d11834 as c26, d11835 as c27, d11836 as c28, d11837 as c29, d11838 as c30, d11839 as c31, d11843 as c32 } from '../descriptors/data/570.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d451 as d451 } from '../descriptors/data/27.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d451;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutMarketingOptIn"]:c0(),["CheckoutTaxCalculationRequest"]:c1(),["CreateShopRequest"]:c2(),["ImageInputFile"]:c3(),["ImageInputSourceURL"]:c4(),["MetadataRequest"]:c5(),["MoneyValue"]:c6(),["SharedCodec3121"]:c7(),["SharedCodec3122"]:c8(),["SharedCodec654"]:c9(),["SharedCodec655"]:c10(),["SharedCodec656"]:c11(),["SharedCodec657"]:c12(),["SharedCodec658"]:c13(),["SharedCodec659"]:c14(),["SharedCodec660"]:c15(),["SharedCodec661"]:c16(),["SharedCodec662"]:c17(),["SharedCodec663"]:c18(),["SharedCodec664"]:c19(),["SharedCodec665"]:c20(),["SharedCodec666"]:c21(),["SharedCodec667"]:c22(),["SharedCodec668"]:c23(),["SharedCodec669"]:c24(),["SharedCodec670"]:c25(),["SharedCodec671"]:c26(),["SharedCodec672"]:c27(),["SharedCodec673"]:c28(),["SharedCodec674"]:c29(),["SharedCodec675"]:c30(),["SharedCodec676"]:c31(),["ShopListingRequest"]:c32()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateShopRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
