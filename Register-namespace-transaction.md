```typescript
import { Deadline, Account, NetworkType, TransactionHttp, Listener, RegisterNamespaceTransaction, UInt64, SignedTransaction, PublicAccount } from 'tsjs-xpx-catapult-sdk';

const transactionHttp = new TransactionHttp('http://localhost:3000');
const listener = new Listener('http://localhost:3000');

const sender = Account.createFromPrivateKey(
    '28FCECEA252231D2C86E1BCF7DD541552BDBBEFBB09324758B3AC199B4AA7B78',
    NetworkType.MIJIN_TEST);

const announceAndWaitForConfirmation = (signedTx: SignedTransaction) => {
    listener.open().then(() => {
        const subscription = listener.confirmed(PublicAccount.createFromPublicKey(signedTx.signer, NetworkType.MIJIN_TEST).address).subscribe(confirmed => {
            if (confirmed && confirmed.transactionInfo && confirmed.transactionInfo.hash === signedTx.hash) {
                console.log('confirmed: ' + JSON.stringify(confirmed));
                subscription.unsubscribe();
                listener.close();
            }
        }, error => {
            console.error(error);
        }, () => {
            console.log('done.');
        });

        transactionHttp.announce(signedTx);
    });
}

const registerNamespaceTx = RegisterNamespaceTransaction.createRootNamespace(
    Deadline.create(),
    "my-root-namespace",
    UInt64.fromUint(100000),
    NetworkType.MIJIN_TEST
);

const signedRegisterRootNamespace = sender.sign(registerNamespaceTx);

const registerNamespaceTransactionExample = () => {
    announceAndWaitForConfirmation(signedRegisterRootNamespace);
}

const registerSubNamespaceTx = RegisterNamespaceTransaction.createSubNamespace(
    Deadline.create(),
    "my-sub-namespace",
    "my-root-namespace",
    NetworkType.MIJIN_TEST
)

const signedRegisterSubnamespaceTransaction = sender.sign(registerSubNamespaceTx);

const registerSubnamespaceTransactionExample = () => {
    announceAndWaitForConfirmation(signedRegisterSubnamespaceTransaction);
}

export {
    registerNamespaceTransactionExample,
    registerSubnamespaceTransactionExample
}
```