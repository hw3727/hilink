import { IHilink } from "./hilink";

const defaultHilink: IHilink = {
  getDevCacheAll(devId: "0", json_body: string, resultCallback: string) {
    return window.hilink?.getDevCacheAll(devId, json_body, resultCallback);
  },
  getDevInfo(devId: "0", sid: string, json_body: string, resultCallback: string) {
    return window.hilink?.getDevInfo(devId, sid, json_body, resultCallback);
  },
  getDevInfoWithProdId(devId: "0", sid: string, json_body: string, resultCallback: string) {
    return window.hilink?.getDevInfoWithProdId(devId, sid, json_body, resultCallback);
  },
  setDeviceInfo(devId: "0", json_body: string, resultCallback: string) {
    return window.hilink?.setDeviceInfo(devId, json_body, resultCallback);
  },
  setMultipleDeviceInfo(
    devId: string,
    json_body: string,
    isParallel: string,
    isWaitAll: string,
    resultCallback: string
  ) {
    return window.hilink?.setMultipleDeviceInfo(devId, json_body, isParallel, isWaitAll, resultCallback);
  },
  setDeviceInfoWithProdId(devId: string, json_body: string, resultCallback: string) {
    return window.hilink?.setDeviceInfoWithProdId(devId, json_body, resultCallback);
  },
  setLongPressDeviceInfo(devId: string, json_body: string, resultCallback: string, isLongPressInProgress: boolean) {
    return window.hilink?.setLongPressDeviceInfo(devId, json_body, resultCallback, isLongPressInProgress);
  },

  setDeviceServiceLoop(
    devId: string,
    serivceId: string,
    json_body: string,
    loopFlag: string,
    intervalTime: string,
    resultCallback: string
  ) {
    return window.hilink?.setDeviceServiceLoop(devId, serivceId, json_body, loopFlag, intervalTime, resultCallback);
  },
  setDeviceInfoWithoutCallback(devId: "0", json_body: string) {
    return window.hilink?.setDeviceInfoWithoutCallback(devId, json_body);
  },

  getDevHistory(
    devId: "0",
    pageNo: string,
    pageSize: string,
    startTime: string,
    endTime: string,
    sid: string,
    character: string,
    json_body: string
  ) {
    return window.hilink?.getDevHistory(devId, pageNo, pageSize, startTime, endTime, sid, character, json_body);
  },
  deleteDeviceHistory(devId: "0", serviceId: string, cursor: string | null, json_body: string) {
    return window.hilink?.deleteDeviceHistory(devId, serviceId, cursor, json_body);
  },
  registerInfraredHubDevice(json_body: string, resultCallback: string) {
    return window.hilink?.registerInfraredHubDevice(json_body, resultCallback);
  },
  regiterInfraredHubDevice(json_body: string, resultCallback: string) {
    return window.hilink?.regiterInfraredHubDevice(json_body, resultCallback);
  },
  deleteInfraredHubDevice(devId: "0", resultCallback: string) {
    return window.hilink?.deleteInfraredHubDevice(devId, resultCallback);
  },
  postDeviceExtendData(json_body: string, resultCallback: string) {
    return window.hilink?.postDeviceExtendData(json_body, resultCallback);
  },
  postDeviceExtendDataById(devId: string, resultCallback: string) {
    return window.hilink?.postDeviceExtendDataById(devId, resultCallback);
  },
  getDeviceExtendData(type: string, resultCallback: string) {
    return window.hilink?.getDeviceExtendData(type, resultCallback);
  },
  getDeviceExtendDataById(json_body: string, resultCallback: string) {
    return window.hilink?.getDeviceExtendDataById(json_body, resultCallback);
  },
  deleteDeviceExtendData(type: string, resultCallback: string) {
    return window.hilink?.deleteDeviceExtendData(type, resultCallback);
  },
  deleteDeviceExtendDataById(devId: string, type: string, resultCallback: string) {
    return window.hilink?.deleteDeviceExtendDataById(devId, type, resultCallback);
  },
  reportDeviceProfileImpermanency(devId: "0", json_body: string, resultCallback: string) {
    return window.hilink?.reportDeviceProfileImpermanency(devId, json_body, resultCallback);
  },
  deleteDevice(isAssociate: string, resultCallback: string) {
    return window.hilink?.deleteDevice(isAssociate, resultCallback);
  },
  modifyDeviceName(deviceName: string, resultCallback: string) {
    return window.hilink?.modifyDeviceName(deviceName, resultCallback);
  },
  modifyDeviceRoomName(chooseRoomString: string, resultCallback: string) {
    return window.hilink?.modifyDeviceRoomName(chooseRoomString, resultCallback);
  },
  getDeviceInfo(resultCallback: string) {
    return window.hilink?.getDeviceInfo(resultCallback);
  },
  uploadObjectReq(file: string, additionInfo: string, callback: string) {
    return window.hilink?.uploadObjectReq(file, additionInfo, callback);
  },
  downloadObjectReq(request: string, callback: string) {
    return window.hilink?.downloadObjectReq(request, callback);
  },
  deleteObjectReq(request: string, callback: string) {
    return window.hilink?.deleteObjectReq(request, callback);
  },
  getUserList(devId: string, callback: string) {
    return window.hilink?.getUserList(devId, callback);
  },
  setUserList(userInfo: string, callback: string) {
    return window.hilink?.setUserList(userInfo, callback);
  },
  updateUserList(userInfo: string, callback: string) {
    return window.hilink?.updateUserList(userInfo, callback);
  },
  getDevStatisticsDataWithQuery(devId: string, request: string, callback: string) {
    return window.hilink?.getDevStatisticsDataWithQuery(devId, request, callback);
  },
  getDevScalarData(devId: string, serviceId: string, characteristicName: string, callback: string) {
    return window.hilink?.getDevScalarData(devId, serviceId, characteristicName, callback);
  },
  getDeviceProfile(callback: string) {
    return window.hilink?.getDeviceProfile(callback);
  },
  getBridgeSubclassRegisteredDevices(callback: string) {
    return window.hilink?.getBridgeSubclassRegisteredDevices(callback);
  },
  getSubDeviceUrl(productId: string, callback: string) {
    return window.hilink?.getSubDeviceUrl(productId, callback);
  },
  getHilinkConnection(deviceId: string, callback: string) {
    return window.hilink?.getHilinkConnection(deviceId, callback);
  },
  getDevInfoAll(deviceId: string, extendData: string, callback: string) {
    return window.hilink?.getDevInfoAll(deviceId, extendData, callback);
  },
  getRoomList(callback: string) {
    return window.hilink?.getRoomList(callback);
  },
  getRules(condition: string, callback: string) {
    return window.hilink?.getRules(condition, callback);
  },
  getSingleRule(ruleId: string, callback: string) {
    return window.hilink?.getSingleRule(ruleId, callback);
  },
  createRule(rule: string, callback: string) {
    return window.hilink?.createRule(rule, callback);
  },
  updateRule(rule: string, callback: string) {
    return window.hilink?.updateRule(rule, callback);
  },
  deleteRules(ruleIds: string, callback: string) {
    return window.hilink?.deleteRules(ruleIds, callback);
  },
  deleteSingleRule(ruleId: string, callback: string) {
    return window.hilink?.deleteSingleRule(ruleId, callback);
  },
  controlRuleActive(ruleId: string, active: string, resultCallback: string) {
    return window.hilink?.controlRuleActive(ruleId, active, resultCallback);
  },
  getDeviceRuleEvents(cursor: string, pageSize: string, startTime: string, endTime: string, resultCallback: string) {
    return window.hilink?.getDeviceRuleEvents(cursor, pageSize, startTime, endTime, resultCallback);
  },
  getAutoRuleSize(resultCallback: string) {
    return window.hilink?.getAutoRuleSize(resultCallback);
  },
  gotoVmall(suffix: string) {
    return window.hilink?.gotoVmall(suffix);
  },
  gotoNative(typeString: string, callback: string) {
    return window.hilink?.gotoNative(typeString, callback);
  },
  showDelayInfoDialog() {
    return window.hilink?.showDelayInfoDialog();
  },
  jumpTo(
    uri:
      | "com.huawei.smarthome.deviceSettingActivity"
      | "com.huawei.smarthome.addSmartlockActivity"
      | "com.huawei.smarthome.deviceinfoactivity"
      | "com.huawei.smarthome.deviceNetinfoActivity",
    resultCallback: string
  ) {
    return window.hilink?.jumpTo(uri, resultCallback);
  },

  jumpToOfflineHelpActivity(deviceId: string, hotline: string, resultCallback: string) {
    return window.hilink?.jumpToOfflineHelpActivity(deviceId, hotline, resultCallback);
  },
  jumpToSelfOfflineHelpActivity(deviceId: string, message: string, resultCallback: string) {
    return window.hilink?.jumpToSelfOfflineHelpActivity(deviceId, message, resultCallback);
  },
  startApp(packageName: string, resultCallback: string) {
    return window.hilink?.startApp(packageName, resultCallback);
  },
  jumpToH5Device(listCount: number, resultCallback: string) {
    return window.hilink?.jumpToH5Device(listCount, resultCallback);
  },
  modifyTitleBar(uri: boolean, argb: string, resultCallback: string) {
    return window.hilink?.modifyTitleBar(uri, argb, resultCallback);
  },
  setTitleEnable(uri: boolean, resultCallback: string) {
    return window.hilink?.setTitleEnable(uri, resultCallback);
  },
  setTitleVisible(uri: boolean, resultCallback: string) {
    return window.hilink?.setTitleVisible(uri, resultCallback);
  },
  addMessage(json_body: string, resultCallback: string) {
    return window.hilink?.addMessage(json_body, resultCallback);
  },
  removeMessage(json_body: string, resultCallback: string) {
    return window.hilink?.removeMessage(json_body, resultCallback);
  },
  setMessageVisible(uri: boolean, resultCallback: string) {
    return window.hilink?.setMessageVisible(uri, resultCallback);
  },
  changeTitleStyle(styleValue: number) {
    return window.hilink?.changeTitleStyle(styleValue);
  },
  showTitleBarIcons(json_body: string, buttonClick: string, isVisible: boolean, resultCallback: string) {
    return window.hilink?.showTitleBarIcons(json_body, buttonClick, isVisible, resultCallback);
  },
  getStatusBarHeight(resultCallback: string) {
    return window.hilink?.getStatusBarHeight(resultCallback);
  },
  toast(time: string, body: string) {
    return window.hilink?.toast(time, body);
  },
  getPadLandscape() {
    return window.hilink?.getPadLandscape();
  },
  finishDeviceActivity() {
    return window.hilink?.finishDeviceActivity();
  },
  printLogDebug(isSaveLog: boolean, tag: string, msg: string) {
    return window.hilink?.printLogDebug(isSaveLog, tag, msg);
  },
  printLog(isSaveLog: boolean, tag: string, msg: string) {
    return window.hilink?.printLog(isSaveLog, tag, msg);
  },
  overrideBackPressed(enable: boolean, resultCallback: string) {
    return window.hilink?.overrideBackPressed(enable, resultCallback);
  },
  overrideSettingClick(enable: boolean, resultCallback: string) {
    return window.hilink?.overrideSettingClick(enable, resultCallback);
  },
  requestThirdPartConfig(json_body: string, resultCallback: string) {
    return window.hilink?.requestThirdPartConfig(json_body, resultCallback);
  },
  setH5Info(key: string, value: string, resultCallback: string) {
    return window.hilink?.setH5Info(key, value, resultCallback);
  },
  setStorageSync(key: string, value: string, resultCallback: string) {
    return window.hilink?.setStorageSync(key, value, resultCallback);
  },
  getVersion(resultCallback: string) {
    return window.hilink?.getVersion(resultCallback);
  },
  refreshWebView() {
    return window.hilink?.refreshWebView();
  },
  verifyPassword(resultCallback: string) {
    return window.hilink?.verifyPassword(resultCallback);
  },
  getAppVersionCode(resultCallback: string) {
    return window.hilink?.getAppVersionCode(resultCallback);
  },
  getUserRole(resultCallback: string) {
    return window.hilink?.getUserRole(resultCallback);
  },
  reportH5SingleDevBiInfo(biKey: string, biH5Info: string) {
    return window.hilink?.reportH5SingleDevBiInfo(biKey, biH5Info);
  },
  takePhoto(fileName: string, resultCallback: string) {
    return window.hilink?.takePhoto(fileName, resultCallback);
  },
  getAppLanguageSync() {
    return window.hilink?.getAppLanguageSync();
  },
  getDarkMode(resultCallback: string) {
    return window.hilink?.getDarkMode(resultCallback);
  },
  setGuideDialogEnable(enabled: boolean, resultCallback: string) {
    return window.hilink?.setGuideDialogEnable(enabled, resultCallback);
  },
  isScreenSpreaded() {
    return window.hilink?.isScreenSpreaded();
  },
  createShortCut(deviceId: string, productId: string, deviceName: string, resultCallback: string = "") {
    return window.hilink?.createShortCut(deviceId, productId, deviceName, resultCallback);
  },
  doHttpsRequest(jsonBody: string, resultCallback: string) {
    return window.hilink?.doHttpsRequest(jsonBody, resultCallback);
  },
};

export function deviceEventCallback(resultCallback: string) {
  window.deviceEventCallback(resultCallback);
}

export function init() {
  window.onPause = () => {};
  window.onResume = () => {};
}

export default defaultHilink;
