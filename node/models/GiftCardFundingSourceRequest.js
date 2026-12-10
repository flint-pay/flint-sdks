import { d918 as c0 } from '../descriptors/data/51.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9680 as c1, d9681 as c2, d9682 as c3, d9683 as c4, d9684 as c5, d9685 as c6, d9686 as c7, d9687 as c8, d9688 as c9, d9689 as c10, d9690 as c11, d9691 as c12, d9692 as c13 } from '../descriptors/data/445.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9693 as c14, d9694 as c15, d9695 as c16, d9696 as c17 } from '../descriptors/data/446.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d918 as d918 } from '../descriptors/data/51.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d918;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["GiftCardFundingSourceRequest"]:c0(),["SharedCodec456"]:c1(),["SharedCodec457"]:c2(),["SharedCodec458"]:c3(),["SharedCodec459"]:c4(),["SharedCodec460"]:c5(),["SharedCodec461"]:c6(),["SharedCodec462"]:c7(),["SharedCodec463"]:c8(),["SharedCodec464"]:c9(),["SharedCodec465"]:c10(),["SharedCodec466"]:c11(),["SharedCodec467"]:c12(),["SharedCodec468"]:c13(),["SharedCodec469"]:c14(),["SharedCodec470"]:c15(),["SharedCodec471"]:c16(),["SharedCodec472"]:c17()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeGiftCardFundingSourceRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
