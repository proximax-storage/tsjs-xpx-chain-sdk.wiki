```typescript
import { ChainHttp, Order, BlockHttp, DiagnosticHttp } from "tsjs-xpx-chain-sdk";

const API_URL = 'http://localhost:3000';

const chainHttp = new ChainHttp(API_URL);
const blockHttp = new BlockHttp(API_URL);
const diagnosticHttp = new DiagnosticHttp(API_URL);

const getBlockInfoForGivenBlockHeight = () => {
    blockHttp.getBlockByHeight(1).subscribe(blockInfo => {
        console.log(blockInfo);
    }, error => {
        console.error(error);
    }, () => {
        console.log("done.");
    })
};

const getTransactionsFromAblock = () => {
    blockHttp.getBlockTransactions(1, { pageSize: 100, order: Order.ASC }).subscribe(transacions => {
        transacions.forEach(tx => {
            console.log(tx);
        });
    }, error => {
        console.error(error);
    }, () => {
        console.log("done.");
    })
}

const getCurrentHeightOfTheChain = () => {
    chainHttp.getBlockchainHeight().subscribe(height => {
        console.log(height.compact());
    }, error => {
        console.error(error);
    }, () => {
        console.log("done.");
    })
}

const getCurrentScoreOfTheChain = () => {
    chainHttp.getBlockchainScore().subscribe(score => {
        console.log(score);
    }, error => {
        console.error(error);
    }, () => {
        console.log("done.");
    })
}

const getTheStorageInformation = () => {
    diagnosticHttp.getDiagnosticStorage().subscribe(blockchainStorageInfo => {
        console.log(blockchainStorageInfo);
    }, error => {
        console.error(error);
    }, () => {
        console.log("done.");
    })
}

const getAnArrayOfBlockInfo = () => {
    blockHttp.getBlocksByHeightWithLimit(1, 20).subscribe(blockInfos => {
        blockInfos.forEach(blockInfo => {
            console.log(blockInfo);
        });
        console.log(blockInfos.length);
    }, error => {
        console.error(error);
    }, () => {
        console.log("done.");
    });
}

getBlockInfoForGivenBlockHeight();
getTransactionsFromAblock();
getCurrentHeightOfTheChain();
getCurrentScoreOfTheChain();
getTheStorageInformation();
getAnArrayOfBlockInfo();
```
