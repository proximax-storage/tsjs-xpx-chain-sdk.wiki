```typescript
import { Deadline, Account, NetworkType, RegisterNamespaceTransaction, UInt64, 
    SignedTransaction, PublicAccount 
} from 'tsjs-xpx-chain-sdk';
import { Network } from '../utils';

const network = new Network('http://localhost:3000');

const sender = Account.createFromPrivateKey(
    '28FCECEA252231D2C86E1BCF7DD541552BDBBEFBB09324758B3AC199B4AA7B78',
    NetworkType.MIJIN_TEST, 1);

const registerNamespaceTx = RegisterNamespaceTransaction.createRootNamespace(
    Deadline.create(),
    "my-root-namespace",
    UInt64.fromUint(100000),
    NetworkType.MIJIN_TEST
);

network.networkProperties.then(networkProperties => {
    const signedRegisterRootNamespace = sender.preV2Sign(registerNamespaceTx, networkProperties.generationHash);

    // register root namespace
    network.announceAndWaitForConfirmation(signedRegisterRootNamespace).then(tx => {
        console.log('Confirmed:');
        console.log(tx);

        const registerSubNamespaceTx = RegisterNamespaceTransaction.createSubNamespace(
            Deadline.create(),
            "my-sub-namespace",
            "my-root-namespace",
            NetworkType.MIJIN_TEST
        )

        const signedRegisterSubnamespaceTransaction = sender.preV2Sign(registerSubNamespaceTx, networkProperties.generationHash);

        // register sub-namespace
        network.announceAndWaitForConfirmation(signedRegisterSubnamespaceTransaction).then(tx => {
            console.log('Confirmed:');
            console.log(tx);
        });
    });
})
```
