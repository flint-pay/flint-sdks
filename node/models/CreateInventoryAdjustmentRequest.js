import { d339 as c0 } from '../descriptors/data/17.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9845 as c1, d9847 as c2, d9849 as c3 } from '../descriptors/data/453.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9875 as c4, d9871 as c5, d9872 as c6, d9873 as c7, d9876 as c13, d9877 as c14, d9878 as c15, d9874 as c16 } from '../descriptors/data/455.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d9850 as c8, d9851 as c9, d9852 as c10, d9853 as c11, d9854 as c12, d9859 as c17, d9860 as c18, d9861 as c19, d9862 as c20, d9863 as c21, d9864 as c22, d9865 as c23 } from '../descriptors/data/454.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { d339 as d339 } from '../descriptors/data/17.js?sdk=6bd22e863c97dc007cdfffc88e81d1f1d904059d5c3528fc7f5d382223c84843';
import { lazyCodec, preparedCodec } from '../descriptor-source.js';
const read = d339;
let prepared;
function codec() { return prepared ??= preparedCodec(read(), {["CreateInventoryAdjustmentRequest"]:c0(),["InventoryAdjustmentConditionChangeLineRequest"]:c1(),["InventoryAdjustmentQuantityLineRequest"]:c2(),["InventoryAdjustmentSetLineRequest"]:c3(),["InventorySourceSystemRequest"]:c4(),["SharedCodec1547"]:c5(),["SharedCodec1548"]:c6(),["SharedCodec1549"]:c7(),["SharedCodec1550"]:c8(),["SharedCodec1551"]:c9(),["SharedCodec1552"]:c10(),["SharedCodec1553"]:c11(),["SharedCodec1554"]:c12(),["SharedCodec508"]:c13(),["SharedCodec509"]:c14(),["SharedCodec510"]:c15(),["SharedCodec511"]:c16(),["SharedCodec512"]:c17(),["SharedCodec513"]:c18(),["SharedCodec514"]:c19(),["SharedCodec515"]:c20(),["SharedCodec516"]:c21(),["SharedCodec517"]:c22(),["SharedCodec518"]:c23()}); }
export { codec as _validate };
import { modelFromCodec } from '../runtime.js';
export function makeCreateInventoryAdjustmentRequest(value) { return modelFromCodec(value, {...codec(), constraints: true}); }
