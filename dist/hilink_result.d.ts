export interface IDeviceResult {
    deviceId: string;
    gatewayId: string;
    nodeType: string;
    devInfo: {
        sn: string;
        model: string;
        devType: string;
        manu: string;
        mac: string;
        hiv: string;
        fwv: string;
        hwv: string;
        swv: string;
        protType: number;
        prodId: string;
        subProdId: string;
    };
    services: {
        st: string;
        ts: string;
        sid: string;
        data: {
            characteristicName1: string;
            characteristicName2: string;
        };
    }[];
}
