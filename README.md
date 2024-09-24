# hilink-ts

``` js
npm i hilink-ts -S
```

``` js
// 从本地查询设备状态
import { getDevCacheAll } from 'hilink-ts'

function resultCallback(resultStr) {
  console.log(resultStr);
}

getDevCacheAll('0', '', 'resultCallback');
```
