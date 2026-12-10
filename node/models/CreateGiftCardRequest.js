import { d321 as c0 } from '../descriptors/data/17.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9705 as c1, d9693 as c21, d9694 as c22, d9695 as c23, d9696 as c24 } from '../descriptors/data/446.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8505 as c2 } from '../descriptors/data/374.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9658 as c3 } from '../descriptors/data/443.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9677 as c4, d9678 as c5, d9673 as c6, d9679 as c7, d9680 as c8, d9681 as c9, d9682 as c10, d9683 as c11, d9684 as c12, d9685 as c13, d9686 as c14, d9687 as c15, d9688 as c16, d9689 as c17, d9690 as c18, d9691 as c19, d9692 as c20, d9674 as c25, d9675 as c26, d9676 as c27 } from '../descriptors/data/445.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9742 as c28, d9743 as c29 } from '../descriptors/data/448.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d321 as d321 } from '../descriptors/data/17.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d321;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateGiftCardRequest"]:c0(),["GiftCardNotificationRecipient"]:c1(),["MoneyValue"]:c2(),["SharedCodec229"]:c3(),["SharedCodec452"]:c4(),["SharedCodec453"]:c5(),["SharedCodec454"]:c6(),["SharedCodec455"]:c7(),["SharedCodec456"]:c8(),["SharedCodec457"]:c9(),["SharedCodec458"]:c10(),["SharedCodec459"]:c11(),["SharedCodec460"]:c12(),["SharedCodec461"]:c13(),["SharedCodec462"]:c14(),["SharedCodec463"]:c15(),["SharedCodec464"]:c16(),["SharedCodec465"]:c17(),["SharedCodec466"]:c18(),["SharedCodec467"]:c19(),["SharedCodec468"]:c20(),["SharedCodec469"]:c21(),["SharedCodec470"]:c22(),["SharedCodec471"]:c23(),["SharedCodec472"]:c24(),["SharedCodec473"]:c25(),["SharedCodec474"]:c26(),["SharedCodec475"]:c27(),["SharedCodec479"]:c28(),["SharedCodec480"]:c29()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateGiftCardRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
