import { TransferTransaction, Deadline, Account, NetworkType, TransactionHttp, Listener, PlainMessage, PublicAccount, SignedTransaction, EmptyMessage, RegisterNamespaceTransaction, UInt64, AliasTransaction, AliasActionType, NamespaceHttp, NamespaceId, Mosaic, MosaicId } from 'tsjs-xpx-chain-sdk';

const transactionHttp = new TransactionHttp('http://localhost:3000');
const namespaceHttp = new NamespaceHttp('http://localhost:3000');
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

// prepare environment
const registerNamespaceTx = RegisterNamespaceTransaction.createRootNamespace(
    Deadline.create(),
    "name",
    UInt64.fromUint(100000),
    NetworkType.MIJIN_TEST
);

const signedRegisterRootNamespace = sender.sign(registerNamespaceTx);

const registerRootNamespaceName = () => {
    announceAndWaitForConfirmation(signedRegisterRootNamespace);
}

const registerSubNamespaceTx = RegisterNamespaceTransaction.createSubNamespace(
    Deadline.create(),
    "alice",
    "name",
    NetworkType.MIJIN_TEST
)

const signedRegisterSubnamespaceTransaction = sender.sign(registerSubNamespaceTx);

const registerSubNamespaceAlice = () => {
    announceAndWaitForConfirmation(signedRegisterSubnamespaceTransaction);
}

const doIt1 = () => {
    namespaceHttp.getNamespacesFromAccount(sender.address).subscribe(nis => {
        namespaceHttp.getNamespacesName(nis.map(ni => ni.id)).subscribe(names => {
            names.forEach(name => {
                if (name.name === 'alice') {
                    console.log(JSON.stringify(name))
                    const linkAddress = AliasTransaction.createForAddress(
                        Deadline.create(),
                        AliasActionType.Link,
                        name.namespaceId,
                        recipient.address,
                        NetworkType.MIJIN_TEST
                    )
                    const signed = sender.sign(linkAddress)
                    announceAndWaitForConfirmation(signed);
                }
            })
        })
    })
}

const txToAlias = TransferTransaction.create(
    Deadline.create(),
    new NamespaceId([3698106912,2269785692]),
    [new Mosaic(new MosaicId([
        481110499,
        231112638
    ]), UInt64.fromUint(1000))],
    PlainMessage.create("hello to an alias"),
    NetworkType.MIJIN_TEST
)

const signedTxToAlias = sender.sign(txToAlias);

announceAndWaitForConfirmation(signedTxToAlias);

// registerRootNamespaceName();

// registerSubNamespaceAlice();

// doIt();