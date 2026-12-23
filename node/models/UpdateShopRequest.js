import { d11145 as c0 } from '../descriptors/data/528.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8922 as c1 } from '../descriptors/data/400.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8682 as c2, d8683 as c3, d8674 as c7 } from '../descriptors/data/385.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8537 as c4 } from '../descriptors/data/375.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11806 as c5, d11807 as c6, d11810 as c10, d11811 as c11, d11812 as c12, d11813 as c13, d11814 as c14 } from '../descriptors/data/568.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8793 as c8 } from '../descriptors/data/392.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11160 as c9 } from '../descriptors/data/529.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11826 as c15, d11827 as c16, d11828 as c24, d11829 as c25, d11831 as c26, d11832 as c27 } from '../descriptors/data/569.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d10622 as c17, d10623 as c18 } from '../descriptors/data/497.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11745 as c19, d11746 as c20 } from '../descriptors/data/564.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d9363 as c21, d9364 as c22, d9365 as c23 } from '../descriptors/data/424.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d11833 as c28, d11834 as c29, d11835 as c30, d11836 as c31, d11837 as c32, d11838 as c33, d11839 as c34, d11842 as c35 } from '../descriptors/data/570.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8410 as c36 } from '../descriptors/data/359.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { d8410 as d8410 } from '../descriptors/data/359.js?sdk=f8a1395fb0776474dd2170888d750d905fc77cfa15ee13aff70881317c000e9c';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8410;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutMarketingOptInPatchRequest"]:c0(),["CheckoutTaxCalculationRequest"]:c1(),["ImageInputFile"]:c2(),["ImageInputSourceURL"]:c3(),["MoneyValue"]:c4(),["SharedCodec3119"]:c5(),["SharedCodec3120"]:c6(),["SharedCodec3357"]:c7(),["SharedCodec3360"]:c8(),["SharedCodec3449"]:c9(),["SharedCodec3500"]:c10(),["SharedCodec3501"]:c11(),["SharedCodec3502"]:c12(),["SharedCodec3503"]:c13(),["SharedCodec3504"]:c14(),["SharedCodec656"]:c15(),["SharedCodec657"]:c16(),["SharedCodec658"]:c17(),["SharedCodec659"]:c18(),["SharedCodec660"]:c19(),["SharedCodec661"]:c20(),["SharedCodec662"]:c21(),["SharedCodec663"]:c22(),["SharedCodec664"]:c23(),["SharedCodec665"]:c24(),["SharedCodec666"]:c25(),["SharedCodec668"]:c26(),["SharedCodec669"]:c27(),["SharedCodec670"]:c28(),["SharedCodec671"]:c29(),["SharedCodec672"]:c30(),["SharedCodec673"]:c31(),["SharedCodec674"]:c32(),["SharedCodec675"]:c33(),["SharedCodec676"]:c34(),["ShopListingPatchRequest"]:c35(),["UpdateShopRequest"]:c36()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateShopRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
