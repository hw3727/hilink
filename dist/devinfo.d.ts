import { HuaweiTimestamp } from "./time";
export interface IDevInfo {
    devType: string;
    fwv: string;
    hiv: string;
    hwv: string;
    mac: string;
    manu: string;
    model: string;
    prodId: string;
    protType: string;
    setupType: string;
    sn: string;
    swv: string;
    udid: string;
}
export interface IDevService<S, D> {
    sid: string;
    st: string;
    reportId: S;
    data?: D;
    ts?: Date;
}
export type Bool = "true" | "false";
export interface IDevResult<S, D> {
    controlStatus: number;
    devId: string;
    devInfo: IDevInfo;
    devName: string;
    devTags: {
        sharable: Bool;
        personal: Bool;
        groupStatus: Bool;
    };
    deviceAliasNames: [];
    deviceId: string;
    deviceaddstatus: number;
    gatewayId: string;
    homeId: string;
    homeName: string;
    installationStatus: number;
    isDeleted: boolean;
    isLocalDevice: boolean;
    isTitleOrNot: boolean;
    nodeType: string;
    operations: string[];
    prodId: string;
    redPointFlag: number;
    registryTime: HuaweiTimestamp;
    role: string;
    roomAliasNames: string[];
    roomId: number;
    roomName: string;
    services: IDevService<S, D>[];
    status: string;
    supportShare: boolean;
}
export interface ICacheDevResult<S, D> extends IDevResult<S, D> {
    homeType: string;
    from: string;
}
