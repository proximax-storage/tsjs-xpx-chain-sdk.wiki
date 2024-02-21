import { TransferTransaction, Deadline, Account, NetworkType, 
    PlainMessage, RegisterNamespaceTransaction, UInt64, AliasActionType, 
    Mosaic, MosaicId, AddressAliasTransaction 
} from 'tsjs-xpx-chain-sdk';
import { Network } from '../utils';

const network = new Network('http://localhost:3000');
const NETWORK_TYPE = NetworkType.MIJIN_TEST;

const sender = Account.createFromPrivateKey(
    '28FCECEA252231D2C86E1BCF7DD541552BDBBEFBB09324758B3AC199B4AA7B78',
    NETWORK_TYPE, 1);

// prepare environment

const registerNamespaceTx = RegisterNamespaceTransaction.createRootNamespace(
    Deadline.create(),
    "name",
    UInt64.fromUint(100000),
    NETWORK_TYPE
);

network.networkProperties.then(props => {
    const signedRegisterRootNamespace = sender.preV2Sign(registerNamespaceTx, props.generationHash);

    // register root namespace
    network.announceAndWaitForConfirmation(signedRegisterRootNamespace).then(_ => {
        const registerSubNamespaceTx = RegisterNamespaceTransaction.createSubNamespace(
            Deadline.create(),
            "alice",
            "name",
            NETWORK_TYPE
        )

        const signedRegisterSubnamespaceTransaction = sender.preV2Sign(registerSubNamespaceTx, props.generationHash);

        // register sub-namespace
        network.announceAndWaitForConfirmation(signedRegisterSubnamespaceTransaction).then(_ => {
            network.api.namespace.getNamespacesFromAccount(sender.address).subscribe(nis => {
                network.api.namespace.getNamespacesName(nis.map(ni => ni.id)).subscribe(names => {
                    const aliceNs = names.find(nsname => nsname.name === 'name.alice');
                    if (aliceNs) {
                        console.log(JSON.stringify(aliceNs))
                        const linkAddress = AddressAliasTransaction.create(
                            Deadline.create(),
                            AliasActionType.Link,
                            aliceNs.namespaceId,
                            sender.address,
                            NETWORK_TYPE
                        )

                        // link address to namespace
                        const signedLinkAddress = sender.preV2Sign(linkAddress, props.generationHash)
                        network.announceAndWaitForConfirmation(signedLinkAddress). then(_ => {
                            // environment prepared, now we can make te actual transfer transaction to an address alias
                            const txToAlias = TransferTransaction.create(
                                Deadline.create(),
                                aliceNs.namespaceId,
                                [new Mosaic(new MosaicId([
                                    481110499,
                                    231112638
                                ]), UInt64.fromUint(1000))],
                                PlainMessage.create("hello to an alias"),
                                NETWORK_TYPE
                            )

                            const signedTxToAlias = sender.preV2Sign(txToAlias, props.generationHash);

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
