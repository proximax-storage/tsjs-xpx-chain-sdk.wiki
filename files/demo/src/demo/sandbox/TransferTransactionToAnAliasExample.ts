import { TransferTransaction, Deadline, Account, NetworkType, PlainMessage, RegisterNamespaceTransaction, UInt64, AliasActionType, NamespaceId, Mosaic, MosaicId, AddressAliasTransaction } from 'tsjs-xpx-chain-sdk';
import { Network } from '../utils';

const network = new Network('http://localhost:3000');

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

network.networkProperties.then(props => {
    const signedRegisterRootNamespace = sender.sign(registerNamespaceTx, props.generationHash);

    // register root namespace
    network.announceAndWaitForConfirmation(signedRegisterRootNamespace).then(_ => {
        const registerSubNamespaceTx = RegisterNamespaceTransaction.createSubNamespace(
            Deadline.create(),
            "alice",
            "name",
            NetworkType.MIJIN_TEST
        )

        const signedRegisterSubnamespaceTransaction = sender.sign(registerSubNamespaceTx, props.generationHash);

        // register sub-namespace
        network.announceAndWaitForConfirmation(signedRegisterSubnamespaceTransaction).then(_ => {
            network.api.namespace.getNamespacesFromAccount(sender.address).subscribe(nis => {
                network.api.namespace.getNamespacesName(nis.map(ni => ni.id)).subscribe(names => {
                    const aliceNs = names.find(nsname => nsname.name === 'alice');
                    if (aliceNs) {
                        console.log(JSON.stringify(aliceNs))
                        const linkAddress = AddressAliasTransaction.create(
                            Deadline.create(),
                            AliasActionType.Link,
                            aliceNs.namespaceId,
                            recipient.address,
                            NetworkType.MIJIN_TEST
                        )

                        // link address to namespace
                        const signedLinkAddress = sender.sign(linkAddress, props.generationHash)
                        network.announceAndWaitForConfirmation(signedLinkAddress). then(_ => {
                            // environment prepared, now we can make te actual transfer transaction to an address alias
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

                            const signedTxToAlias = sender.sign(txToAlias, props.generationHash);

                            network.announceAndWaitForConfirmation(signedTxToAlias).then(tx => {
                                console.log('Confirmed:');
                                console.log(tx);
                            });
                        });
                    }
                })
            })
        });
    });
});
