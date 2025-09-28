import PopupPanel from "./Panel/PopupPanel";
import LayerManger from "./Manager/LayerManger";
import CpSDK from "./CpTool/SDK/CpSDK";
import AudioManager from "./Manager/AudioManager";

const { ccclass, property } = cc._decorator;

@ccclass
export default class Layer_2 extends PopupPanel {
    @property(cc.Node)
    btn: cc.Node = null;

    onLoad() {
        super.onResize();

        CpSDK.GameEnd();

        this.btn.on("click", () => {
            CpSDK.ClickArea(1, '立即下载');
            AudioManager.play("click");
        });

        AudioManager.play("win");
    }

    closePanel2() {
        this.CloseForTween();
    }
}
