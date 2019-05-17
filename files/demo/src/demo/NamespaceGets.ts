import { NamespaceHttp, NetworkType, NamespaceId, Address, NamespaceInfo } from "tsjs-xpx-catapult-sdk";

const API_URL = 'http://bcstage1.xpxsirius.io:3000';
const NETWORK_TYPE = NetworkType.PRIVATE_TEST;
//const API_URL = 'http://localhost:3000';
//const NETWORK_TYPE = NetworkType.MIJIN_TEST;

const namespaceHttp = new NamespaceHttp(API_URL);
const getNamespaceInformation = () => {
    const namespaceId = new NamespaceId([
        2434186742,
        3220914849
    ]);
    namespaceHttp.getNamespace(namespaceId).subscribe(namespaceInfo => {
        console.log(namespaceInfo);
    }, error => {
        console.error(error);
    }, () => {
        console.log('done.');
    })
}

const getNamespacesAnAccountOwns = () => {
    const address = Address.createFromRawAddress('VARNASAS2BIAB6LMFA3FPMGBPGIJGK6IJGOH3FCE');
    namespaceHttp.getNamespacesFromAccount(address).subscribe(namespaceInfos => {
        console.log(namespaceInfos);
    }, error => {
        console.error(error);
    }, () => {
        console.log('done.');
    })
}

const getNamespacesMultipleAccountsOwn = () => {
    const address = Address.createFromRawAddress('VARNASAS2BIAB6LMFA3FPMGBPGIJGK6IJGOH3FCE');
    namespaceHttp.getNamespacesFromAccounts([address]).subscribe(namespaceInfos => {
        console.log(namespaceInfos);
    }, error => {
        console.error(error);
    }, () => {
        console.log('done.');
    })
}

const getReadableNamesForSetOfNamespaces = () => {
    const address = Address.createFromRawAddress('VARNASAS2BIAB6LMFA3FPMGBPGIJGK6IJGOH3FCE');
    namespaceHttp.getNamespacesFromAccount(address).subscribe(namespaceInfos => {
        namespaceHttp.getNamespacesName(namespaceInfos.map(namespaceInfo => namespaceInfo.id))
        .subscribe(namespaceNames => {
            console.log(namespaceNames);
        }, error => {
            console.error(error);
        }, () => {
            console.log('done.');
        });
    }, error => {
        console.error(error);
    }, () => {
        // console.log('done.');
    })
}

export {
    getNamespaceInformation,
    getNamespacesAnAccountOwns,
    getNamespacesMultipleAccountsOwn,
    getReadableNamesForSetOfNamespaces
}