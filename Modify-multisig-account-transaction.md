```typescript
import { Deadline, Account, NetworkType, TransactionHttp, Listener, SignedTransaction, PublicAccount, ModifyMultisigAccountTransaction, MultisigCosignatoryModification, MultisigCosignatoryModificationType } from 'tsjs-xpx-catapult-sdk';

const transactionHttp = new TransactionHttp('http://localhost:3000');
const listener = new Listener('http://localhost:3000');

const toBecomeMultisig = Account.createFromPrivateKey(
    '0123456789012345678901234567890123456789012345678901234567890123',
    NetworkType.MIJIN_TEST);
const cosignatory1 = Account.createFromPrivateKey(
    '1123456789012345678901234567890123456789012345678901234567890123',
    NetworkType.MIJIN_TEST);
const cosignatory2 = Account.createFromPrivateKey(
    '2123456789012345678901234567890123456789012345678901234567890123',
    NetworkType.MIJIN_TEST);
const cosignatory3 = Account.createFromPrivateKey(
    '3123456789012345678901234567890123456789012345678901234567890123',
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

const modifyMultisigAccountTx = ModifyMultisigAccountTransaction.create(
    Deadline.create(),
    2,
    2,
    [
        new MultisigCosignatoryModification(MultisigCosignatoryModificationType.Add, cosignatory1.publicAccount),
        new MultisigCosignatoryModification(MultisigCosignatoryModificationType.Add, cosignatory2.publicAccount),
        new MultisigCosignatoryModification(MultisigCosignatoryModificationType.Add, cosignatory3.publicAccount),
    ],
    NetworkType.MIJIN_TEST
)

const signedModifyMultisigAccountTransaction = toBecomeMultisig.sign(modifyMultisigAccountTx);

const modifyMultisigAccountTransactionExample = () => {
    announceAndWaitForConfirmation(signedModifyMultisigAccountTransaction);
}

export {
    modifyMultisigAccountTransactionExample
}
```