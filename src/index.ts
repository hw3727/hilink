import { IHilink } from "./hilink";

const defaultHilink: IHilink = {
  getDevCacheAll(devId: "0", json_body: string, resultCallback: string) {
    window.hilink?.getDevCacheAll(devId, json_body, resultCallback);
  },
  getDevInfo(devId: "0", sid: string, json_body: string, resultCallback: string) {
    window.hilink?.getDevInfo(devId, sid, json_body, resultCallback);
  },
  getDevInfoWithProdId(devId: "0", sid: string, json_body: string, resultCallback: string) {
    window.hilink?.getDevInfoWithProdId(devId, sid, json_body, resultCallback);
  },
  setDeviceInfo(devId: "0", json_body: string, resultCallback: string) {
    window.hilink?.setDeviceInfo(devId, json_body, resultCallback);
  },
  setMultipleDeviceInfo(
    devId: string,
    json_body: string,
    isParallel: string,
    isWaitAll: string,
    resultCallback: string
  ) {
    window.hilink?.setMultipleDeviceInfo(devId, json_body, isParallel, isWaitAll, resultCallback);
  },
  setDeviceInfoWithProdId(devId: string, json_body: string, resultCallback: string) {
    window.hilink?.setDeviceInfoWithProdId(devId, json_body, resultCallback);
  },
  setLongPressDeviceInfo(devId: string, json_body: string, resultCallback: string, isLongPressInProgress: boolean) {
    window.hilink?.setLongPressDeviceInfo(devId, json_body, resultCallback, isLongPressInProgress);
  },

  setDeviceServiceLoop(
    devId: string,
    serivceId: string,
    json_body: string,
    loopFlag: string,
    intervalTime: string,
    resultCallback: string
  ) {
    window.hilink?.setDeviceServiceLoop(devId, serivceId, json_body, loopFlag, intervalTime, resultCallback);
  },
  setDeviceInfoWithoutCallback(devId: "0", json_body: string) {
    window.hilink?.setDeviceInfoWithoutCallback(devId, json_body);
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
    window.hilink?.getDevHistory(devId, pageNo, pageSize, startTime, endTime, sid, character, json_body);
  },
  deleteDeviceHistory(devId: "0", serviceId: string, cursor: string | null, json_body: string) {
    window.hilink?.deleteDeviceHistory(devId, serviceId, cursor, json_body);
  },
  registerInfraredHubDevice(json_body: string, resultCallback: string) {
    window.hilink?.registerInfraredHubDevice(json_body, resultCallback);
  },
  regiterInfraredHubDevice(json_body: string, resultCallback: string) {
    window.hilink?.regiterInfraredHubDevice(json_body, resultCallback);
  },
  deleteInfraredHubDevice(devId: "0", resultCallback: string) {
    window.hilink?.deleteInfraredHubDevice(devId, resultCallback);
  },
  postDeviceExtendData(json_body: string, resultCallback: string) {
    window.hilink?.postDeviceExtendData(json_body, resultCallback);
  },
  postDeviceExtendDataById(devId: string, resultCallback: string) {
    window.hilink?.postDeviceExtendDataById(devId, resultCallback);
  },
  getDeviceExtendData(type: string, resultCallback: string) {
    window.hilink?.getDeviceExtendData(type, resultCallback);
  },
  getDeviceExtendDataById(json_body: string, resultCallback: string) {
    window.hilink?.getDeviceExtendDataById(json_body, resultCallback);
  },
  deleteDeviceExtendData(type: string, resultCallback: string) {
    window.hilink?.deleteDeviceExtendData(type, resultCallback);
  },
  deleteDeviceExtendDataById(devId: string, type: string, resultCallback: string) {
    window.hilink?.deleteDeviceExtendDataById(devId, type, resultCallback);
  },
  reportDeviceProfileImpermanency(devId: "0", json_body: string, resultCallback: string) {
    window.hilink?.reportDeviceProfileImpermanency(devId, json_body, resultCallback);
  },
  deleteDevice(isAssociate: string, resultCallback: string) {
    window.hilink?.deleteDevice(isAssociate, resultCallback);
  },
  modifyDeviceName(deviceName: string, resultCallback: string) {
    window.hilink?.modifyDeviceName(deviceName, resultCallback);
  },
  modifyDeviceRoomName(chooseRoomString: string, resultCallback: string) {
    window.hilink?.modifyDeviceRoomName(chooseRoomString, resultCallback);
  },
  getDeviceInfo(resultCallback: string) {
    window.hilink?.getDeviceInfo(resultCallback);
  },
  uploadObjectReq(file: string, additionInfo: string, callback: string) {
    window.hilink?.uploadObjectReq(file, additionInfo, callback);
  },
  downloadObjectReq(request: string, callback: string) {
    window.hilink?.downloadObjectReq(request, callback);
  },
  deleteObjectReq(request: string, callback: string) {
    window.hilink?.deleteObjectReq(request, callback);
  },
  getUserList(devId: string, callback: string) {
    window.hilink?.getUserList(devId, callback);
  },
  setUserList(userInfo: string, callback: string) {
    window.hilink?.setUserList(userInfo, callback);
  },
  updateUserList(userInfo: string, callback: string) {
    window.hilink?.updateUserList(userInfo, callback);
  },
  getDevStatisticsDataWithQuery(devId: string, request: string, callback: string) {
    window.hilink?.getDevStatisticsDataWithQuery(devId, request, callback);
  },
  getDevScalarData(devId: string, serviceId: string, characteristicName: string, callback: string) {
    window.hilink?.getDevScalarData(devId, serviceId, characteristicName, callback);
  },
  getDeviceProfile(callback: string) {
    window.hilink?.getDeviceProfile(callback);
  },
  getBridgeSubclassRegisteredDevices(callback: string) {
    window.hilink?.getBridgeSubclassRegisteredDevices(callback);
  },
  getSubDeviceUrl(productId: string, callback: string) {
    window.hilink?.getSubDeviceUrl(productId, callback);
  },
  getHilinkConnection(deviceId: string, callback: string) {
    window.hilink?.getHilinkConnection(deviceId, callback);
  },
  getDevInfoAll(deviceId: string, extendData: string, callback: string) {
    window.hilink?.getDevInfoAll(deviceId, extendData, callback);
  },
  getRoomList(callback: string) {
    window.hilink?.getRoomList(callback);
  },
  getRules(condition: string, callback: string) {
    window.hilink?.getRules(condition, callback);
  },
  getSingleRule(ruleId: string, callback: string) {
    window.hilink?.getSingleRule(ruleId, callback);
  },
  createRule(rule: string, callback: string) {
    window.hilink?.createRule(rule, callback);
  },
  updateRule(rule: string, callback: string) {
    window.hilink?.updateRule(rule, callback);
  },
  deleteRules(ruleIds: string, callback: string) {
    window.hilink?.deleteRules(ruleIds, callback);
  },
  deleteSingleRule(ruleId: string, callback: string) {
    window.hilink?.deleteSingleRule(ruleId, callback);
  },
  controlRuleActive(ruleId: string, active: string, resultCallback: string) {
    window.hilink?.controlRuleActive(ruleId, active, resultCallback);
  },
  getDeviceRuleEvents(cursor: string, pageSize: string, startTime: string, endTime: string, resultCallback: string) {
    window.hilink?.getDeviceRuleEvents(cursor, pageSize, startTime, endTime, resultCallback);
  },
  getAutoRuleSize(resultCallback: string) {
    window.hilink?.getAutoRuleSize(resultCallback);
  },
  gotoVmall(suffix: string) {
    window.hilink?.gotoVmall(suffix);
  },
  gotoNative(typeString: string, callback: string) {
    window.hilink?.gotoNative(typeString, callback);
  },
  showDelayInfoDialog() {
    window.hilink?.showDelayInfoDialog();
  },
  jumpTo(
    uri:
      | "com.huawei.smarthome.deviceSettingActivity"
      | "com.huawei.smarthome.addSmartlockActivity"
      | "com.huawei.smarthome.deviceinfoactivity"
      | "com.huawei.smarthome.deviceNetinfoActivity",
    resultCallback: string
  ) {
    window.hilink?.jumpTo(uri, resultCallback);
  },

  jumpToOfflineHelpActivity(deviceId: string, hotline: string, resultCallback: string) {
    window.hilink?.jumpToOfflineHelpActivity(deviceId, hotline, resultCallback);
  },
  jumpToSelfOfflineHelpActivity(deviceId: string, message: string, resultCallback: string) {
    window.hilink?.jumpToSelfOfflineHelpActivity(deviceId, message, resultCallback);
  },
  startApp(packageName: string, resultCallback: string) {
    window.hilink?.startApp(packageName, resultCallback);
  },
  jumpToH5Device(listCount: number, resultCallback: string) {
    window.hilink?.jumpToH5Device(listCount, resultCallback);
  },
  modifyTitleBar(uri: boolean, argb: string, resultCallback: string) {
    window.hilink?.modifyTitleBar(uri, argb, resultCallback);
  },
  setTitleEnable(uri: boolean, resultCallback: string) {
    window.hilink?.setTitleEnable(uri, resultCallback);
  },
  setTitleVisible(uri: boolean, resultCallback: string) {
    window.hilink?.setTitleVisible(uri, resultCallback);
  },
  addMessage(json_body: string, resultCallback: string) {
    window.hilink?.addMessage(json_body, resultCallback);
  },
  removeMessage(json_body: string, resultCallback: string) {
    window.hilink?.removeMessage(json_body, resultCallback);
  },
  setMessageVisible(uri: boolean, resultCallback: string) {
    window.hilink?.setMessageVisible(uri, resultCallback);
  },
  changeTitleStyle(styleValue: number) {
    window.hilink?.changeTitleStyle(styleValue);
  },
  showTitleBarIcons(json_body: string, buttonClick: string, isVisible: boolean, resultCallback: string) {
    window.hilink?.showTitleBarIcons(json_body, buttonClick, isVisible, resultCallback);
  },
  getStatusBarHeight(resultCallback: string) {
    window.hilink?.getStatusBarHeight(resultCallback);
  },
  toast(time: string, body: string) {
    window.hilink?.toast(time, body);
  },
  getPadLandscape() {
    window.hilink?.getPadLandscape();
  },
  finishDeviceActivity() {
    window.hilink?.finishDeviceActivity();
  },
  printLogDebug(isSaveLog: boolean, tag: string, msg: string) {
    window.hilink?.printLogDebug(isSaveLog, tag, msg);
  },
  printLog(isSaveLog: boolean, tag: string, msg: string) {
    window.hilink?.printLog(isSaveLog, tag, msg);
  },
  overrideBackPressed(enable: boolean, resultCallback: string) {
    window.hilink?.overrideBackPressed(enable, resultCallback);
  },
  overrideSettingClick(enable: boolean, resultCallback: string) {
    window.hilink?.overrideSettingClick(enable, resultCallback);
  },
  requestThirdPartConfig(json_body: string, resultCallback: string) {
    window.hilink?.requestThirdPartConfig(json_body, resultCallback);
  },
  setH5Info(key: string, value: string, resultCallback: string) {
    window.hilink?.setH5Info(key, value, resultCallback);
  },
  setStorageSync(key: string, value: string, resultCallback: string) {
    window.hilink?.setStorageSync(key, value, resultCallback);
  },
  getVersion(resultCallback: string) {
    window.hilink?.getVersion(resultCallback);
  },
  refreshWebView() {
    window.hilink?.refreshWebView();
  },
  verifyPassword(resultCallback: string) {
    window.hilink?.verifyPassword(resultCallback);
  },
  getAppVersionCode(resultCallback: string) {
    window.hilink?.getAppVersionCode(resultCallback);
  },
  getUserRole(resultCallback: string) {
    window.hilink?.getUserRole(resultCallback);
  },
  reportH5SingleDevBiInfo(biKey: string, biH5Info: string) {
    window.hilink?.reportH5SingleDevBiInfo(biKey, biH5Info);
  },
  takePhoto(fileName: string, resultCallback: string) {
    window.hilink?.takePhoto(fileName, resultCallback);
  },
  getAppLanguageSync() {
    window.hilink?.getAppLanguageSync();
  },
  getDarkMode(resultCallback: string) {
    window.hilink?.getDarkMode(resultCallback);
  },
  setGuideDialogEnable(enabled: boolean, resultCallback: string) {
    window.hilink?.setGuideDialogEnable(enabled, resultCallback);
  },
  isScreenSpreaded() {
    window.hilink?.isScreenSpreaded();
  },
  createShortCut(deviceId: string, productId: string, deviceName: string, resultCallback: string = "") {
    window.hilink?.createShortCut(deviceId, productId, deviceName, resultCallback);
  },
  doHttpsRequest(jsonBody: string, resultCallback: string) {
    window.hilink?.doHttpsRequest(jsonBody, resultCallback);
  },
};

export function deviceEventCallback(resultCallback: string) {
  window.deviceEventCallback(resultCallback);
}

export default defaultHilink;
