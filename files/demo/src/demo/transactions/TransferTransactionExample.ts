import { TransferTransaction, Deadline, Account, NetworkType, TransactionHttp, Listener, PlainMessage, PublicAccount, SignedTransaction, EmptyMessage } from 'tsjs-xpx-chain-sdk';

const transactionHttp = new TransactionHttp('http://localhost:3000');
const listener = new Listener('http://localhost:3000');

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

const sender = Account.createFromPrivateKey(
    '28FCECEA252231D2C86E1BCF7DD541552BDBBEFBB09324758B3AC199B4AA7B78',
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
    announceAndWaitForConfirmation(signedTx);
}

export {
    transferTransactionExample
}