import Layer_1 from "./Layer_1";
import LayerManger from "./Manager/LayerManger";
import Monster_0 from "./Monster_0";

const {ccclass, property} = cc._decorator;

@ccclass
export default class BoxMonster extends Monster_0 {
    protected death(){
        super.death();

        LayerManger.Instance.GetLayer(Layer_1).ShowBoxNode(this.node.position);
    }
}
