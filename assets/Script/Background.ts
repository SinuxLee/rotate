import { GetViewH, GetViewW } from "./Config/SystemConfig";
import BaseLayer from "./Base/BaseLayer";

const { ccclass, property } = cc._decorator;

@ccclass
export default class Background extends BaseLayer {
    @property(cc.Node)
    img_bg: cc.Node = null;

    onLoad() {
        super.onResize();
        this.node.scale = 1;

        this.node.on('ResizeView', (event) => {
            event.stopPropagation();
            this.resizeBg();
        });

        this.resizeBg();
    }

    start() {

    }

    resizeBg() {
        if (GetViewW() > GetViewH()) {
            this.img_bg.scale = GetViewW() / GetViewH();
        } else {
            this.node.scale = this.img_bg.scale = 1;
            this.img_bg.width = 1280;
            this.img_bg.height = GetViewH();
        }
    }
}
