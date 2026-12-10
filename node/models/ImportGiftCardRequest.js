import { d9705 as c0, d9693 as c22, d9694 as c23, d9695 as c24, d9696 as c25 } from '../descriptors/data/446.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9754 as c1 } from '../descriptors/data/448.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9755 as c2, d9766 as c4, d9767 as c5 } from '../descriptors/data/449.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d8505 as c3 } from '../descriptors/data/374.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9677 as c6, d9678 as c7, d9679 as c8, d9680 as c9, d9681 as c10, d9682 as c11, d9683 as c12, d9684 as c13, d9685 as c14, d9686 as c15, d9687 as c16, d9688 as c17, d9689 as c18, d9690 as c19, d9691 as c20, d9692 as c21 } from '../descriptors/data/445.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { d9755 as d9755 } from '../descriptors/data/449.js?sdk=fa43ac0ad1a9d4e145584fafeccbb4d0d57b36932c02b6280e53b67555b00a94';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d9755;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["GiftCardNotificationRecipient"]:c0(),["ImportGiftCardFunding"]:c1(),["ImportGiftCardRequest"]:c2(),["MoneyValue"]:c3(),["SharedCodec1508"]:c4(),["SharedCodec1509"]:c5(),["SharedCodec452"]:c6(),["SharedCodec453"]:c7(),["SharedCodec455"]:c8(),["SharedCodec456"]:c9(),["SharedCodec457"]:c10(),["SharedCodec458"]:c11(),["SharedCodec459"]:c12(),["SharedCodec460"]:c13(),["SharedCodec461"]:c14(),["SharedCodec462"]:c15(),["SharedCodec463"]:c16(),["SharedCodec464"]:c17(),["SharedCodec465"]:c18(),["SharedCodec466"]:c19(),["SharedCodec467"]:c20(),["SharedCodec468"]:c21(),["SharedCodec469"]:c22(),["SharedCodec470"]:c23(),["SharedCodec471"]:c24(),["SharedCodec472"]:c25()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeImportGiftCardRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
