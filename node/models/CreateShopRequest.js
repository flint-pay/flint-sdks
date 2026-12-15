import { d8847 as c0 } from '../descriptors/data/397.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8909 as c1 } from '../descriptors/data/400.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d445 as c2 } from '../descriptors/data/27.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8671 as c3, d8672 as c4, d8660 as c5 } from '../descriptors/data/385.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d8530 as c6 } from '../descriptors/data/375.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11795 as c7, d11796 as c8 } from '../descriptors/data/570.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11811 as c9, d11812 as c10, d11813 as c11, d11814 as c12, d11815 as c20, d11816 as c21, d11817 as c22, d11818 as c23, d11819 as c24, d11820 as c25, d11821 as c26, d11822 as c27, d11823 as c28, d11824 as c29, d11825 as c30, d11826 as c31, d11830 as c32 } from '../descriptors/data/571.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d10605 as c13, d10606 as c14 } from '../descriptors/data/498.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d11732 as c15, d11733 as c16 } from '../descriptors/data/566.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d9349 as c17, d9350 as c18, d9351 as c19 } from '../descriptors/data/424.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { d445 as d445 } from '../descriptors/data/27.js?sdk=29af859137aa97b8a7bcf7cc7568eb390228d4b03feff91d2e08d21024b25537';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d445;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CheckoutMarketingOptIn"]:c0(),["CheckoutTaxCalculationRequest"]:c1(),["CreateShopRequest"]:c2(),["ImageInputFile"]:c3(),["ImageInputSourceURL"]:c4(),["MetadataRequest"]:c5(),["MoneyValue"]:c6(),["SharedCodec3090"]:c7(),["SharedCodec3091"]:c8(),["SharedCodec636"]:c9(),["SharedCodec637"]:c10(),["SharedCodec638"]:c11(),["SharedCodec639"]:c12(),["SharedCodec640"]:c13(),["SharedCodec641"]:c14(),["SharedCodec642"]:c15(),["SharedCodec643"]:c16(),["SharedCodec644"]:c17(),["SharedCodec645"]:c18(),["SharedCodec646"]:c19(),["SharedCodec647"]:c20(),["SharedCodec648"]:c21(),["SharedCodec649"]:c22(),["SharedCodec650"]:c23(),["SharedCodec651"]:c24(),["SharedCodec652"]:c25(),["SharedCodec653"]:c26(),["SharedCodec654"]:c27(),["SharedCodec655"]:c28(),["SharedCodec656"]:c29(),["SharedCodec657"]:c30(),["SharedCodec658"]:c31(),["ShopListingRequest"]:c32()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateShopRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
