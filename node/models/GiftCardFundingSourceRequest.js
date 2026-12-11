import { d918 as c0 } from '../descriptors/data/51.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9680 as c1, d9681 as c2, d9682 as c3, d9683 as c4, d9684 as c5, d9685 as c6, d9686 as c7, d9687 as c8, d9688 as c9, d9689 as c10, d9690 as c11, d9691 as c12, d9692 as c13 } from '../descriptors/data/445.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d9693 as c14, d9694 as c15, d9695 as c16, d9696 as c17 } from '../descriptors/data/446.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { d918 as d918 } from '../descriptors/data/51.js?sdk=b0a7fc891c25675c06a95efae4d205743fa5a167b2a94dbe8bb9d5416e2e1fef';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d918;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["GiftCardFundingSourceRequest"]:c0(),["SharedCodec456"]:c1(),["SharedCodec457"]:c2(),["SharedCodec458"]:c3(),["SharedCodec459"]:c4(),["SharedCodec460"]:c5(),["SharedCodec461"]:c6(),["SharedCodec462"]:c7(),["SharedCodec463"]:c8(),["SharedCodec464"]:c9(),["SharedCodec465"]:c10(),["SharedCodec466"]:c11(),["SharedCodec467"]:c12(),["SharedCodec468"]:c13(),["SharedCodec469"]:c14(),["SharedCodec470"]:c15(),["SharedCodec471"]:c16(),["SharedCodec472"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeGiftCardFundingSourceRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
