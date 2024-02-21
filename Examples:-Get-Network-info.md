```typescript
import { NetworkHttp } from "tsjs-xpx-chain-sdk";

const API_URL = 'http://localhost:3000';

const networkHttp = new NetworkHttp(API_URL);

const getNetworkType = () => {
    networkHttp.getNetworkType().subscribe({
        next: networkType => {
            console.log(networkType);
        }, 
        error: error => {
            console.error(error);
        }, 
        complete: () => {
            console.log('done.');
        }
    });
};

getNetworkType();

```
