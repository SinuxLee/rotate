const { ccclass, property } = cc._decorator;

@ccclass
export default class NodeBus extends cc.Component {
    private _customData: any = null;

    onLoad() {
        cc.game.addPersistRootNode(this.node);
    }

    public setData(value) {
        this._customData = value;
    }

    public getData(): any {
        return this._customData;
    }
}
