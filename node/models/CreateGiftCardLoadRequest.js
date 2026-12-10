import { d315 as c0 } from '../descriptors/data/16.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8505 as c1 } from '../descriptors/data/374.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9658 as c2 } from '../descriptors/data/443.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9677 as c3, d9678 as c4, d9673 as c5, d9679 as c6, d9680 as c7, d9681 as c8, d9682 as c9, d9683 as c10, d9684 as c11, d9685 as c12, d9686 as c13, d9687 as c14, d9688 as c15, d9689 as c16, d9690 as c17, d9691 as c18, d9692 as c19, d9674 as c24, d9675 as c25, d9676 as c26 } from '../descriptors/data/445.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9693 as c20, d9694 as c21, d9695 as c22, d9696 as c23 } from '../descriptors/data/446.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d315 as d315 } from '../descriptors/data/16.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d315;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateGiftCardLoadRequest"]:c0(),["MoneyValue"]:c1(),["SharedCodec229"]:c2(),["SharedCodec452"]:c3(),["SharedCodec453"]:c4(),["SharedCodec454"]:c5(),["SharedCodec455"]:c6(),["SharedCodec456"]:c7(),["SharedCodec457"]:c8(),["SharedCodec458"]:c9(),["SharedCodec459"]:c10(),["SharedCodec460"]:c11(),["SharedCodec461"]:c12(),["SharedCodec462"]:c13(),["SharedCodec463"]:c14(),["SharedCodec464"]:c15(),["SharedCodec465"]:c16(),["SharedCodec466"]:c17(),["SharedCodec467"]:c18(),["SharedCodec468"]:c19(),["SharedCodec469"]:c20(),["SharedCodec470"]:c21(),["SharedCodec471"]:c22(),["SharedCodec472"]:c23(),["SharedCodec473"]:c24(),["SharedCodec474"]:c25(),["SharedCodec475"]:c26()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateGiftCardLoadRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
