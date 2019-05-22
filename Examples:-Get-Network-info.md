```typescript
import { NetworkHttp, NetworkType } from "tsjs-xpx-catapult-sdk";

const API_URL = 'http://localhost:3000';
const NETWORK_TYPE = NetworkType.MIJIN_TEST;

const networkHttp = new NetworkHttp(API_URL);

const getNetworkType = () => {
    networkHttp.getNetworkType().subscribe(networkType => {
        console.log(networkType);
    }, error => {
        console.error(error);
    }, () => {
        console.log('done.');
    });
};

export {
    getNetworkType
}
```