import { d11131 as c0 } from '../descriptors/data/530.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8909 as c1 } from '../descriptors/data/400.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8671 as c2, d8672 as c3, d8661 as c7 } from '../descriptors/data/385.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c4 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11793 as c5, d11794 as c6, d11797 as c10, d11798 as c11, d11799 as c12, d11800 as c13, d11801 as c14 } from '../descriptors/data/570.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8780 as c8 } from '../descriptors/data/392.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11146 as c9 } from '../descriptors/data/531.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11813 as c15, d11814 as c16, d11815 as c24, d11816 as c25, d11818 as c26, d11819 as c27, d11820 as c28, d11821 as c29, d11822 as c30, d11823 as c31, d11824 as c32, d11825 as c33, d11826 as c34, d11829 as c35 } from '../descriptors/data/571.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10605 as c17, d10606 as c18 } from '../descriptors/data/498.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11732 as c19, d11733 as c20 } from '../descriptors/data/566.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9349 as c21, d9350 as c22, d9351 as c23 } from '../descriptors/data/424.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8397 as c36 } from '../descriptors/data/358.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8397 as d8397 } from '../descriptors/data/358.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d8397;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutMarketingOptInPatchRequest"]:c0(),["CheckoutTaxCalculationRequest"]:c1(),["ImageInputFile"]:c2(),["ImageInputSourceURL"]:c3(),["MoneyValue"]:c4(),["SharedCodec3088"]:c5(),["SharedCodec3089"]:c6(),["SharedCodec3326"]:c7(),["SharedCodec3329"]:c8(),["SharedCodec3418"]:c9(),["SharedCodec3469"]:c10(),["SharedCodec3470"]:c11(),["SharedCodec3471"]:c12(),["SharedCodec3472"]:c13(),["SharedCodec3473"]:c14(),["SharedCodec638"]:c15(),["SharedCodec639"]:c16(),["SharedCodec640"]:c17(),["SharedCodec641"]:c18(),["SharedCodec642"]:c19(),["SharedCodec643"]:c20(),["SharedCodec644"]:c21(),["SharedCodec645"]:c22(),["SharedCodec646"]:c23(),["SharedCodec647"]:c24(),["SharedCodec648"]:c25(),["SharedCodec650"]:c26(),["SharedCodec651"]:c27(),["SharedCodec652"]:c28(),["SharedCodec653"]:c29(),["SharedCodec654"]:c30(),["SharedCodec655"]:c31(),["SharedCodec656"]:c32(),["SharedCodec657"]:c33(),["SharedCodec658"]:c34(),["ShopListingPatchRequest"]:c35(),["UpdateShopRequest"]:c36()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeUpdateShopRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
