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
export interface IDevResult<S, D> {
    controlStatus: number;
    devId: string;
    devInfo: IDevInfo;
    devName: string;
    devTags: {
        sharable: "true";
        personal: "false";
        groupStatus: "false";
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
    nodeType: "ENDPOINT";
    operations: ["EXECUTE", "WRITE", "READ"];
    prodId: string;
    redPointFlag: number;
    registryTime: Date;
    role: "owner";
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
