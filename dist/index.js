const defaultHilink = {
    getDevCacheAll(devId, json_body, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDevCacheAll(devId, json_body, resultCallback);
    },
    getDevInfo(devId, sid, json_body, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDevInfo(devId, sid, json_body, resultCallback);
    },
    getDevInfoWithProdId(devId, sid, json_body, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDevInfoWithProdId(devId, sid, json_body, resultCallback);
    },
    setDeviceInfo(devId, json_body, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setDeviceInfo(devId, json_body, resultCallback);
    },
    setMultipleDeviceInfo(devId, json_body, isParallel, isWaitAll, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setMultipleDeviceInfo(devId, json_body, isParallel, isWaitAll, resultCallback);
    },
    setDeviceInfoWithProdId(devId, json_body, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setDeviceInfoWithProdId(devId, json_body, resultCallback);
    },
    setLongPressDeviceInfo(devId, json_body, resultCallback, isLongPressInProgress) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setLongPressDeviceInfo(devId, json_body, resultCallback, isLongPressInProgress);
    },
    setDeviceServiceLoop(devId, serivceId, json_body, loopFlag, intervalTime, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setDeviceServiceLoop(devId, serivceId, json_body, loopFlag, intervalTime, resultCallback);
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
    registerInfraredHubDevice(json_body, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.registerInfraredHubDevice(json_body, resultCallback);
    },
    regiterInfraredHubDevice(json_body, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.regiterInfraredHubDevice(json_body, resultCallback);
    },
    deleteInfraredHubDevice(devId, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.deleteInfraredHubDevice(devId, resultCallback);
    },
    postDeviceExtendData(json_body, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.postDeviceExtendData(json_body, resultCallback);
    },
    postDeviceExtendDataById(devId, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.postDeviceExtendDataById(devId, resultCallback);
    },
    getDeviceExtendData(type, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDeviceExtendData(type, resultCallback);
    },
    getDeviceExtendDataById(json_body, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDeviceExtendDataById(json_body, resultCallback);
    },
    deleteDeviceExtendData(type, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.deleteDeviceExtendData(type, resultCallback);
    },
    deleteDeviceExtendDataById(devId, type, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.deleteDeviceExtendDataById(devId, type, resultCallback);
    },
    reportDeviceProfileImpermanency(devId, json_body, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.reportDeviceProfileImpermanency(devId, json_body, resultCallback);
    },
    deleteDevice(isAssociate, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.deleteDevice(isAssociate, resultCallback);
    },
    modifyDeviceName(deviceName, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.modifyDeviceName(deviceName, resultCallback);
    },
    modifyDeviceRoomName(chooseRoomString, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.modifyDeviceRoomName(chooseRoomString, resultCallback);
    },
    getDeviceInfo(resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDeviceInfo(resultCallback);
    },
    uploadObjectReq(file, additionInfo, callback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.uploadObjectReq(file, additionInfo, callback);
    },
    downloadObjectReq(request, callback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.downloadObjectReq(request, callback);
    },
    deleteObjectReq(request, callback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.deleteObjectReq(request, callback);
    },
    getUserList(devId, callback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getUserList(devId, callback);
    },
    setUserList(userInfo, callback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setUserList(userInfo, callback);
    },
    updateUserList(userInfo, callback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.updateUserList(userInfo, callback);
    },
    getDevStatisticsDataWithQuery(devId, request, callback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDevStatisticsDataWithQuery(devId, request, callback);
    },
    getDevScalarData(devId, serviceId, characteristicName, callback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDevScalarData(devId, serviceId, characteristicName, callback);
    },
    getDeviceProfile(callback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDeviceProfile(callback);
    },
    getBridgeSubclassRegisteredDevices(callback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getBridgeSubclassRegisteredDevices(callback);
    },
    getSubDeviceUrl(productId, callback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getSubDeviceUrl(productId, callback);
    },
    getHilinkConnection(deviceId, callback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getHilinkConnection(deviceId, callback);
    },
    getDevInfoAll(deviceId, extendData, callback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDevInfoAll(deviceId, extendData, callback);
    },
    getRoomList(callback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getRoomList(callback);
    },
    getRules(condition, callback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getRules(condition, callback);
    },
    getSingleRule(ruleId, callback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getSingleRule(ruleId, callback);
    },
    createRule(rule, callback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.createRule(rule, callback);
    },
    updateRule(rule, callback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.updateRule(rule, callback);
    },
    deleteRules(ruleIds, callback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.deleteRules(ruleIds, callback);
    },
    deleteSingleRule(ruleId, callback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.deleteSingleRule(ruleId, callback);
    },
    controlRuleActive(ruleId, active, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.controlRuleActive(ruleId, active, resultCallback);
    },
    getDeviceRuleEvents(cursor, pageSize, startTime, endTime, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDeviceRuleEvents(cursor, pageSize, startTime, endTime, resultCallback);
    },
    getAutoRuleSize(resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getAutoRuleSize(resultCallback);
    },
    gotoVmall(suffix) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.gotoVmall(suffix);
    },
    gotoNative(typeString, callback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.gotoNative(typeString, callback);
    },
    showDelayInfoDialog() {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.showDelayInfoDialog();
    },
    jumpTo(uri, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.jumpTo(uri, resultCallback);
    },
    jumpToOfflineHelpActivity(deviceId, hotline, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.jumpToOfflineHelpActivity(deviceId, hotline, resultCallback);
    },
    jumpToSelfOfflineHelpActivity(deviceId, message, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.jumpToSelfOfflineHelpActivity(deviceId, message, resultCallback);
    },
    startApp(packageName, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.startApp(packageName, resultCallback);
    },
    jumpToH5Device(listCount, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.jumpToH5Device(listCount, resultCallback);
    },
    modifyTitleBar(uri, argb, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.modifyTitleBar(uri, argb, resultCallback);
    },
    setTitleEnable(uri, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setTitleEnable(uri, resultCallback);
    },
    setTitleVisible(uri, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setTitleVisible(uri, resultCallback);
    },
    addMessage(json_body, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.addMessage(json_body, resultCallback);
    },
    removeMessage(json_body, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.removeMessage(json_body, resultCallback);
    },
    setMessageVisible(uri, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setMessageVisible(uri, resultCallback);
    },
    changeTitleStyle(styleValue) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.changeTitleStyle(styleValue);
    },
    showTitleBarIcons(json_body, buttonClick, isVisible, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.showTitleBarIcons(json_body, buttonClick, isVisible, resultCallback);
    },
    getStatusBarHeight(resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getStatusBarHeight(resultCallback);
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
    overrideBackPressed(enable, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.overrideBackPressed(enable, resultCallback);
    },
    overrideSettingClick(enable, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.overrideSettingClick(enable, resultCallback);
    },
    requestThirdPartConfig(json_body, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.requestThirdPartConfig(json_body, resultCallback);
    },
    setH5Info(key, value, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setH5Info(key, value, resultCallback);
    },
    setStorageSync(key, value, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setStorageSync(key, value, resultCallback);
    },
    getVersion(resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getVersion(resultCallback);
    },
    refreshWebView() {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.refreshWebView();
    },
    verifyPassword(resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.verifyPassword(resultCallback);
    },
    getAppVersionCode(resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getAppVersionCode(resultCallback);
    },
    getUserRole(resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getUserRole(resultCallback);
    },
    reportH5SingleDevBiInfo(biKey, biH5Info) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.reportH5SingleDevBiInfo(biKey, biH5Info);
    },
    takePhoto(fileName, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.takePhoto(fileName, resultCallback);
    },
    getAppLanguageSync() {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getAppLanguageSync();
    },
    getDarkMode(resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.getDarkMode(resultCallback);
    },
    setGuideDialogEnable(enabled, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.setGuideDialogEnable(enabled, resultCallback);
    },
    isScreenSpreaded() {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.isScreenSpreaded();
    },
    createShortCut(deviceId, productId, deviceName, resultCallback = "") {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.createShortCut(deviceId, productId, deviceName, resultCallback);
    },
    doHttpsRequest(jsonBody, resultCallback) {
        var _a;
        return (_a = window.hilink) === null || _a === void 0 ? void 0 : _a.doHttpsRequest(jsonBody, resultCallback);
    },
};
export function deviceEventCallback(resultCallback) {
    window.deviceEventCallback(resultCallback);
}
export function init() {
    window.onPause = () => { };
    window.onResume = () => { };
}
export default defaultHilink;
