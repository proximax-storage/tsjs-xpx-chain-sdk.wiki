```typescript
import { NetworkHttp } from "tsjs-xpx-chain-sdk";

const API_URL = 'http://localhost:3000';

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

getNetworkType();
```
