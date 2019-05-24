```typescript
import { TransferTransaction, Deadline, Account, NetworkType, TransactionHttp, Listener, PlainMessage } from 'tsjs-xpx-catapult-sdk';

const transactionHttp = new TransactionHttp('http://localhost:3000');
const listener = new Listener('http://localhost:3000');

const sender = Account.createFromPrivateKey(
    '0123456789012345678901234567890123456789012345678901234567890123',
    NetworkType.MIJIN_TEST);

const recipient = Account.createFromPrivateKey(
    '0123456789012345678901234567890123456789012345678901234567890123',
    NetworkType.MIJIN_TEST).publicAccount;

const tx = TransferTransaction.create(
    Deadline.create(),
    recipient.address,
    [],
    PlainMessage.create('Hello!'),
    NetworkType.MIJIN_TEST
);

const signedTx = sender.sign(tx);

const transferTransactionExample = () => {
    listener.open().then(() => {
        const subscription = listener.confirmed(recipient.address).subscribe(confirmed => {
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

export {
    transferTransactionExample
}
```