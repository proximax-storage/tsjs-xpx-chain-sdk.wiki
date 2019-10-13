```typescript
```typescript
import { Listener, Address } from "tsjs-xpx-chain-sdk";

const listener = new Listener('http://localhost:3000');

const subscribeNewBlock = () => {
    listener.open().then(() => {
        const subscription = listener.newBlock().subscribe(blockInfo => {
            console.log(JSON.stringify(blockInfo));
        }, error => {
            console.error(error);
        }, () => {
            console.log('done.');
        })
    });
}

const subscribeStatus = (address: Address) => {
    listener.open().then(() => {
        const subscription = listener.status(address).subscribe(transactionStatusError => {
            console.log(JSON.stringify(transactionStatusError));
        }, error => {
            console.error(error);
        }, () => {
            console.log('done.');
        })
    });
}

const subscribeConfirmed = (address: Address) => {
    listener.open().then(() => {
        const subscription = listener.confirmed(address).subscribe(transaction => {
            console.log(JSON.stringify(transaction));
        }, error => {
            console.error(error);
        }, () => {
            console.log('done.');
        })
    });
}

const subscribeUnconfirmedAdded = (address: Address) => {
    listener.open().then(() => {
        const subscription = listener.unconfirmedAdded(address).subscribe(transaction => {
            console.log(JSON.stringify(transaction));
        }, error => {
            console.error(error);
        }, () => {
            console.log('done.');
        })
    });
}

const subscribeUnconfirmedRemoved = (address: Address) => {
    listener.open().then(() => {
        const subscription = listener.unconfirmedRemoved(address).subscribe(hash => {
            console.log(hash);
        }, error => {
            console.error(error);
        }, () => {
            console.log('done.');
        })
    });
}

const subscribePartialAdded = (address: Address) => {
    listener.open().then(() => {
        const subscription = listener.aggregateBondedAdded(address).subscribe(aggregateTransaction => {
            console.log(JSON.stringify(aggregateTransaction));
        }, error => {
            console.error(error);
        }, () => {
            console.log('done.');
        })
    });
}

const subscribePartialRemoved = (address: Address) => {
    listener.open().then(() => {
        const subscription = listener.aggregateBondedRemoved(address).subscribe(hash => {
            console.log(hash);
        }, error => {
            console.error(error);
        }, () => {
            console.log('done.');
        })
    });
}

const subscribeCosignatureAdded = (address: Address) => {
    listener.open().then(() => {
        const subscription = listener.cosignatureAdded(address).subscribe(cosignatureSignedTransaction => {
            console.log(JSON.stringify(cosignatureSignedTransaction));
        }, error => {
            console.error(error);
        }, () => {
            console.log('done.');
        })
    });
}

export {
    subscribeStatus,
    subscribeNewBlock,
    subscribeConfirmed,
    subscribeUnconfirmedAdded,
    subscribeUnconfirmedRemoved,
    subscribePartialAdded,
    subscribePartialRemoved,
    subscribeCosignatureAdded
}
``````
