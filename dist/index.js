var _a;
const defaultHilink = {
    getDevCacheAll(devId, json_body, cb) {
        var _a;
        window.hilinkCb.getDevCacheAll = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDevCacheAll(devId, json_body, "hilinkCb.getDevCacheAll");
    },
    getDevInfo(devId, sid, json_body, cb) {
        var _a;
        window.hilinkCb.getDevInfo = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDevInfo(devId, sid, json_body, "hilinkCb.getDevInfo");
    },
    getDevInfoWithProdId(devId, sid, json_body, cb) {
        var _a;
        window.hilinkCb.getDevInfoWithProdId = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDevInfoWithProdId(devId, sid, json_body, "hilinkCb.getDevInfoWithProdId");
    },
    setDeviceInfo(devId, json_body, cb) {
        var _a;
        window.hilinkCb.setDeviceInfo = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setDeviceInfo(devId, json_body, "hilinkCb.setDeviceInfo");
    },
    setMultipleDeviceInfo(devId, json_body, isParallel, isWaitAll, cb) {
        var _a;
        window.hilinkCb.setMultipleDeviceInfo = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setMultipleDeviceInfo(devId, json_body, isParallel, isWaitAll, "hilinkCb.setMultipleDeviceInfo");
    },
    setDeviceInfoWithProdId(devId, json_body, cb) {
        var _a;
        window.hilinkCb.setDeviceInfoWithProdId = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setDeviceInfoWithProdId(devId, json_body, "hilinkCb.setDeviceInfoWithProdId");
    },
    setLongPressDeviceInfo(devId, json_body, cb, isLongPressInProgress) {
        var _a;
        window.hilinkCb.setLongPressDeviceInfo = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setLongPressDeviceInfo(devId, json_body, "hilinkCb.setLongPressDeviceInfo", isLongPressInProgress);
    },
    setDeviceServiceLoop(devId, serivceId, json_body, loopFlag, intervalTime, cb) {
        var _a;
        window.hilinkCb.setDeviceServiceLoop = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setDeviceServiceLoop(devId, serivceId, json_body, loopFlag, intervalTime, "hilinkCb.setDeviceServiceLoop");
    },
    setDeviceInfoWithoutCallback(devId, json_body) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setDeviceInfoWithoutCallback(devId, json_body);
    },
    getDevHistory(devId, pageNo, pageSize, startTime, endTime, sid, character, json_body) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDevHistory(devId, pageNo, pageSize, startTime, endTime, sid, character, json_body);
    },
    deleteDeviceHistory(devId, serviceId, cursor, json_body) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.deleteDeviceHistory(devId, serviceId, cursor, json_body);
    },
    registerInfraredHubDevice(json_body, cb) {
        var _a;
        window.hilinkCb.registerInfraredHubDevice = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.registerInfraredHubDevice(json_body, "hilinkCb.registerInfraredHubDevice");
    },
    regiterInfraredHubDevice(json_body, cb) {
        var _a;
        window.hilinkCb.regiterInfraredHubDevice = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.regiterInfraredHubDevice(json_body, "hilinkCb.regiterInfraredHubDevice");
    },
    deleteInfraredHubDevice(devId, cb) {
        var _a;
        window.hilinkCb.deleteInfraredHubDevice = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.deleteInfraredHubDevice(devId, "hilinkCb.deleteInfraredHubDevice");
    },
    postDeviceExtendData(json_body, cb) {
        var _a;
        window.hilinkCb.postDeviceExtendData = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.postDeviceExtendData(json_body, "hilinkCb.postDeviceExtendData");
    },
    postDeviceExtendDataById(devId, cb) {
        var _a;
        window.hilinkCb.postDeviceExtendDataById = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.postDeviceExtendDataById(devId, "hilinkCb.postDeviceExtendDataById");
    },
    getDeviceExtendData(type, cb) {
        var _a;
        window.hilinkCb.getDeviceExtendData = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDeviceExtendData(type, "hilinkCb.getDeviceExtendData");
    },
    getDeviceExtendDataById(json_body, cb) {
        var _a;
        window.hilinkCb.getDeviceExtendDataById = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDeviceExtendDataById(json_body, "hilinkCb.getDeviceExtendDataById");
    },
    deleteDeviceExtendData(type, cb) {
        var _a;
        window.hilinkCb.deleteDeviceExtendData = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.deleteDeviceExtendData(type, "hilinkCb.deleteDeviceExtendData");
    },
    deleteDeviceExtendDataById(devId, type, cb) {
        var _a;
        window.hilinkCb.deleteDeviceExtendDataById = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.deleteDeviceExtendDataById(devId, type, "hilinkCb.deleteDeviceExtendDataById");
    },
    reportDeviceProfileImpermanency(devId, json_body, cb) {
        var _a;
        window.hilinkCb.reportDeviceProfileImpermanency = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.reportDeviceProfileImpermanency(devId, json_body, "hilinkCb.reportDeviceProfileImpermanency");
    },
    deleteDevice(isAssociate, cb) {
        var _a;
        window.hilinkCb.deleteDevice = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.deleteDevice(isAssociate, "hilinkCb.deleteDevice");
    },
    modifyDeviceName(deviceName, cb) {
        var _a;
        window.hilinkCb.modifyDeviceName = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.modifyDeviceName(deviceName, "hilinkCb.modifyDeviceName");
    },
    modifyDeviceRoomName(chooseRoomString, cb) {
        var _a;
        window.hilinkCb.modifyDeviceRoomName = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.modifyDeviceRoomName(chooseRoomString, "hilinkCb.modifyDeviceRoomName");
    },
    getDeviceInfo(cb) {
        var _a;
        window.hilinkCb.getDeviceInfo = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDeviceInfo("hilinkCb.getDeviceInfo");
    },
    uploadObjectReq(file, additionInfo, cb) {
        var _a;
        window.hilinkCb.uploadObjectReq = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.uploadObjectReq(file, additionInfo, "hilinkCb.uploadObjectReq");
    },
    downloadObjectReq(request, cb) {
        var _a;
        window.hilinkCb.downloadObjectReq = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.downloadObjectReq(request, "hilinkCb.downloadObjectReq");
    },
    deleteObjectReq(request, cb) {
        var _a;
        window.hilinkCb.deleteObjectReq = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.deleteObjectReq(request, "hilinkCb.deleteObjectReq");
    },
    getUserList(devId, cb) {
        var _a;
        window.hilinkCb.getUserList = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getUserList(devId, "hilinkCb.getUserList");
    },
    setUserList(userInfo, cb) {
        var _a;
        window.hilinkCb.setUserList = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setUserList(userInfo, "hilinkCb.setUserList");
    },
    updateUserList(userInfo, cb) {
        var _a;
        window.hilinkCb.updateUserList = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.updateUserList(userInfo, "hilinkCb.updateUserList");
    },
    getDevStatisticsDataWithQuery(devId, request, cb) {
        var _a;
        window.hilinkCb.getDevStatisticsDataWithQuery = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDevStatisticsDataWithQuery(devId, request, "hilinkCb.getDevStatisticsDataWithQuery");
    },
    getDevScalarData(devId, serviceId, characteristicName, cb) {
        var _a;
        window.hilinkCb.getDevScalarData = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDevScalarData(devId, serviceId, characteristicName, "hilinkCb.getDevScalarData");
    },
    getDeviceProfile(cb) {
        var _a;
        window.hilinkCb.getDeviceProfile = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDeviceProfile("hilinkCb.getDeviceProfile");
    },
    getBridgeSubclassRegisteredDevices(cb) {
        var _a;
        window.hilinkCb.getBridgeSubclassRegisteredDevices = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getBridgeSubclassRegisteredDevices("hilinkCb.getBridgeSubclassRegisteredDevices");
    },
    getSubDeviceUrl(productId, cb) {
        var _a;
        window.hilinkCb.getSubDeviceUrl = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getSubDeviceUrl(productId, "hilinkCb.getSubDeviceUrl");
    },
    getHilinkConnection(deviceId, cb) {
        var _a;
        window.hilinkCb.getHilinkConnection = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getHilinkConnection(deviceId, "hilinkCb.getHilinkConnection");
    },
    getDevInfoAll(deviceId, extendData, cb) {
        var _a;
        window.hilinkCb.getDevInfoAll = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDevInfoAll(deviceId, extendData, "hilinkCb.getDevInfoAll");
    },
    getRoomList(cb) {
        var _a;
        window.hilinkCb.getRoomList = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getRoomList("hilinkCb.getRoomList");
    },
    getRules(condition, cb) {
        var _a;
        window.hilinkCb.getRules = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getRules(condition, "hilinkCb.getRules");
    },
    getSingleRule(ruleId, cb) {
        var _a;
        window.hilinkCb.getSingleRule = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getSingleRule(ruleId, "hilinkCb.getSingleRule");
    },
    createRule(rule, cb) {
        var _a;
        window.hilinkCb.createRule = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.createRule(rule, "hilinkCb.createRule");
    },
    updateRule(rule, cb) {
        var _a;
        window.hilinkCb.updateRule = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.updateRule(rule, "hilinkCb.updateRule");
    },
    deleteRules(ruleIds, cb) {
        var _a;
        window.hilinkCb.deleteRules = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.deleteRules(ruleIds, "hilinkCb.deleteRules");
    },
    deleteSingleRule(ruleId, cb) {
        var _a;
        window.hilinkCb.deleteSingleRule = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.deleteSingleRule(ruleId, "hilinkCb.deleteSingleRule");
    },
    controlRuleActive(ruleId, active, cb) {
        var _a;
        window.hilinkCb.controlRuleActive = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.controlRuleActive(ruleId, active, "controlRuleActive");
    },
    getDeviceRuleEvents(cursor, pageSize, startTime, endTime, cb) {
        var _a;
        window.hilinkCb.getDeviceRuleEvents = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDeviceRuleEvents(cursor, pageSize, startTime, endTime, "hilinkCb.getDeviceRuleEvents");
    },
    getAutoRuleSize(cb) {
        var _a;
        window.hilinkCb.getAutoRuleSize = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getAutoRuleSize("hilinkCb.getAutoRuleSize");
    },
    gotoVmall(suffix) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.gotoVmall(suffix);
    },
    gotoNative(typeString, cb) {
        var _a;
        window.hilinkCb.gotoNative = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.gotoNative(typeString, "hilinkCb.gotoNative");
    },
    showDelayInfoDialog() {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.showDelayInfoDialog();
    },
    jumpTo(uri, cb) {
        var _a, _b, _c, _d, _e;
        switch (uri) {
            case "com.huawei.smarthome.addSmartlockActivity":
                window.hilinkCb.jumpToAddSmartlockActivity = cb;
                return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.jumpTo(uri, "hilinkCb.jumpToAddSmartlockActivity");
            case "com.huawei.smarthome.deviceNetinfoActivity":
                window.hilinkCb.jumpToDeviceNetinfoActivity = cb;
                return (_b = window.hilink) === null || _b === void 0 ? void 0 : _b.jumpTo(uri, "hilinkCb.jumpToDeviceNetinfoActivity");
            case "com.huawei.smarthome.deviceSettingActivity":
                window.hilinkCb.jumpToDeviceSettingActivity = cb;
                return (_c = window.hilink) === null || _c === void 0 ? void 0 : _c.jumpTo(uri, "hilinkCb.jumpToDeviceSettingActivity");
            case "com.huawei.smarthome.deviceinfoactivity":
                window.hilinkCb.jumpToDeviceinfoactivity = cb;
                return (_d = window.hilink) === null || _d === void 0 ? void 0 : _d.jumpTo(uri, "hilinkCb.jumpToDeviceinfoactivity");
            case "com.huawei.smarthome.timerPage":
                window.hilinkCb.jumpToTimerPage = cb;
                return (_e = window.hilink) === null || _e === void 0 ? void 0 : _e.jumpTo(uri, "hilinkCb.jumpToTimerPage");
            default:
                break;
        }
    },
    jumpToOfflineHelpActivity(deviceId, hotline, cb) {
        var _a;
        window.hilinkCb.jumpToOfflineHelpActivity = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.jumpToOfflineHelpActivity(deviceId, hotline, "hilinkCb.jumpToOfflineHelpActivity");
    },
    jumpToSelfOfflineHelpActivity(deviceId, message, cb) {
        var _a;
        window.hilinkCb.jumpToSelfOfflineHelpActivity = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.jumpToSelfOfflineHelpActivity(deviceId, message, "hilinkCb.jumpToSelfOfflineHelpActivity");
    },
    startApp(packageName, cb) {
        var _a;
        window.hilinkCb.startApp = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.startApp(packageName, "hilinkCb.startApp");
    },
    jumpToH5Device(listCount, cb) {
        var _a;
        window.hilinkCb.jumpToH5Device = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.jumpToH5Device(listCount, "hilinkCb.jumpToH5Device");
    },
    modifyTitleBar(uri, argb, cb) {
        var _a;
        window.hilinkCb.modifyTitleBar = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.modifyTitleBar(uri, argb, "hilinkCb.modifyTitleBar");
    },
    setTitleEnable(uri, cb) {
        var _a;
        window.hilinkCb.setTitleEnable = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setTitleEnable(uri, "hilinkCb.setTitleEnable");
    },
    setTitleVisible(uri, cb) {
        var _a;
        window.hilinkCb.setTitleVisible = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setTitleVisible(uri, "hilinkCb.setTitleVisible");
    },
    addMessage(json_body, cb) {
        var _a;
        window.hilinkCb.addMessage = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.addMessage(json_body, "hilinkCb.addMessage");
    },
    removeMessage(json_body, cb) {
        var _a;
        window.hilinkCb.removeMessage = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.removeMessage(json_body, "hilinkCb.removeMessage");
    },
    setMessageVisible(uri, cb) {
        var _a;
        window.hilinkCb.setMessageVisible = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setMessageVisible(uri, "hilinkCb.setMessageVisible");
    },
    changeTitleStyle(styleValue) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.changeTitleStyle(styleValue);
    },
    showTitleBarIcons(json_body, buttonClick, isVisible, cb) {
        var _a;
        window.hilinkCb.showTitleBarIcons = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.showTitleBarIcons(json_body, buttonClick, isVisible, "hilinkCb.showTitleBarIcons");
    },
    getStatusBarHeight(cb) {
        var _a;
        window.hilinkCb.getStatusBarHeight = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getStatusBarHeight("hilinkCb.getStatusBarHeight");
    },
    toast(time, body) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.toast(time, body);
    },
    getPadLandscape() {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getPadLandscape();
    },
    finishDeviceActivity() {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.finishDeviceActivity();
    },
    printLogDebug(isSaveLog, tag, msg) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.printLogDebug(isSaveLog, tag, msg);
    },
    printLog(isSaveLog, tag, msg) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.printLog(isSaveLog, tag, msg);
    },
    overrideBackPressed(enable, cb) {
        var _a;
        window.hilinkCb.overrideBackPressed = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.overrideBackPressed(enable, "hilinkCb.overrideBackPressed");
    },
    overrideSettingClick(enable, cb) {
        var _a;
        window.hilinkCb.overrideSettingClick = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.overrideSettingClick(enable, "hilinkCb.overrideSettingClick");
    },
    requestThirdPartConfig(json_body, cb) {
        var _a;
        window.hilinkCb.requestThirdPartConfig = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.requestThirdPartConfig(json_body, "hilinkCb.requestThirdPartConfig");
    },
    setH5Info(key, value, cb) {
        var _a;
        window.hilinkCb.setH5Info = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setH5Info(key, value, "hilinkCb.setH5Info");
    },
    setStorageSync(key, value, cb) {
        var _a;
        window.hilinkCb.setStorageSync = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setStorageSync(key, value, "hilinkCb.setStorageSync");
    },
    getVersion(cb) {
        var _a;
        window.hilinkCb.getVersion = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getVersion("hilinkCb.getVersion");
    },
    refreshWebView() {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.refreshWebView();
    },
    verifyPassword(cb) {
        var _a;
        window.hilinkCb.verifyPassword = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.verifyPassword("hilinkCb.verifyPassword");
    },
    getAppVersionCode(cb) {
        var _a;
        window.hilinkCb.getAppVersionCode = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getAppVersionCode("hilinkCb.getAppVersionCode");
    },
    getUserRole(cb) {
        var _a;
        window.hilinkCb.getUserRole = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getUserRole("hilinkCb.getUserRole");
    },
    reportH5SingleDevBiInfo(biKey, biH5Info) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.reportH5SingleDevBiInfo(biKey, biH5Info);
    },
    takePhoto(fileName, cb) {
        var _a;
        window.hilinkCb.takePhoto = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.takePhoto(fileName, "hilinkCb.takePhoto");
    },
    getAppLanguageSync() {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getAppLanguageSync();
    },
    getDarkMode(cb) {
        var _a;
        window.hilinkCb.getDarkMode = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDarkMode("hilinkCb.getDarkMode");
    },
    setGuideDialogEnable(enabled, cb) {
        var _a;
        window.hilinkCb.setGuideDialogEnable = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setGuideDialogEnable(enabled, "hilinkCb.setGuideDialogEnable");
    },
    isScreenSpreaded() {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.isScreenSpreaded();
    },
    createShortCut(deviceId, productId, deviceName, cb = () => "") {
        var _a;
        window.hilinkCb.createShortCut = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.createShortCut(deviceId, productId, deviceName, "hilinkCb.createShortCut");
    },
    doHttpsRequest(jsonBody, cb) {
        var _a;
        window.hilinkCb.doHttpsRequest = cb;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.doHttpsRequest(jsonBody, "hilinkCb.doHttpsRequest");
    },
};
export function deviceEventCallback(cb) {
    var _a;
    window.onDeviceEventCallback = () => cb();
    (_a = window.deviceEventCallback) === null || _a === void 0 ? void 0 : _a.call(window, "onDeviceEventCallback");
}
export function init() {
    window.onPause = () => { };
    window.onResume = () => { };
    window.onNetworkChanged = () => { };
}
window.onDeviceEventCallback = () => { };
(_a = window.deviceEventCallback) === null || _a === void 0 ? void 0 : _a.call(window, "onDeviceEventCallback");
window.hilinkCb = {
    getDevCacheAll() { },
    getDevInfo() { },
    getDevInfoWithProdId() { },
    setDeviceInfo() { },
    setMultipleDeviceInfo() { },
    setDeviceInfoWithProdId() { },
    setLongPressDeviceInfo() { },
    setDeviceServiceLoop() { },
    registerInfraredHubDevice() { },
    regiterInfraredHubDevice() { },
    deleteInfraredHubDevice() { },
    postDeviceExtendData() { },
    postDeviceExtendDataById() { },
    getDeviceExtendData() { },
    getDeviceExtendDataById() { },
    deleteDeviceExtendData() { },
    deleteDeviceExtendDataById() { },
    reportDeviceProfileImpermanency() { },
    deleteDevice() { },
    modifyDeviceName() { },
    modifyDeviceRoomName() { },
    getDeviceInfo() { },
    uploadObjectReq() { },
    downloadObjectReq() { },
    deleteObjectReq() { },
    getUserList() { },
    setUserList() { },
    updateUserList() { },
    getDevStatisticsDataWithQuery() { },
    getDevScalarData() { },
    getDeviceProfile() { },
    getBridgeSubclassRegisteredDevices() { },
    getSubDeviceUrl() { },
    getHilinkConnection() { },
    getDevInfoAll() { },
    getRoomList() { },
    getRules() { },
    getSingleRule() { },
    createRule() { },
    updateRule() { },
    deleteRules() { },
    deleteSingleRule() { },
    controlRuleActive() { },
    getDeviceRuleEvents() { },
    getAutoRuleSize() { },
    gotoNative() { },
    jumpToTimerPage() { },
    jumpToDeviceinfoactivity() { },
    jumpToDeviceNetinfoActivity() { },
    jumpToAddSmartlockActivity() { },
    jumpToDeviceSettingActivity() { },
    jumpToOfflineHelpActivity() { },
    jumpToSelfOfflineHelpActivity() { },
    startApp() { },
    jumpToH5Device() { },
    modifyTitleBar() { },
    setTitleEnable() { },
    setTitleVisible() { },
    addMessage() { },
    removeMessage() { },
    setMessageVisible() { },
    showTitleBarIcons() { },
    getStatusBarHeight() { },
    overrideBackPressed() { },
    overrideSettingClick() { },
    requestThirdPartConfig() { },
    setH5Info() { },
    setStorageSync() { },
    getVersion() { },
    verifyPassword() { },
    getAppVersionCode() { },
    getUserRole() { },
    takePhoto() { },
    getDarkMode() { },
    setGuideDialogEnable() { },
    createShortCut() { },
    doHttpsRequest() { },
};
export default defaultHilink;
