import { TransactionHttp, NetworkType } from "tsjs-xpx-catapult-sdk";
import { stat } from "fs";

const API_URL = 'http://bcstage1.xpxsirius.io:3000';
const NETWORK_TYPE = NetworkType.PRIVATE_TEST;
//const API_URL = 'http://localhost:3000';
//const NETWORK_TYPE = NetworkType.MIJIN_TEST;

const transactionHttp = new TransactionHttp(API_URL);

const getTransactionInformationOfTxIdOrHash = () => {
    const txHash = 'B802649FC96AA7DB62F398FDF587C4E719F67E292D9169EE8C13CB7D5CBA132A';
    const txId = '5CDAB77AC4A135000108D184';
    transactionHttp.getTransaction(txHash).subscribe(transaction => {
        console.log(transaction);
    }, error => {
        console.error(error);
    }, () => {
        console.log('done.');
    });

    transactionHttp.getTransaction(txId).subscribe(transaction => {
        console.log(transaction);
    }, error => {
        console.error(error);
    }, () => {
        console.log('done.');
    });
}

const getTransactionInformationOfSetOfTxIdsOrHashes = () => {
    const txHash1 = 'B802649FC96AA7DB62F398FDF587C4E719F67E292D9169EE8C13CB7D5CBA132A';
    const txHash2 = '7F6306020DC57AA06052EFF4C8B03E18CD19C39F966A9464C56666BD1309D62A';
    const txId1 = '5CDAB77AC4A135000108D184';
    const txId2 = '5CDAB77AC4A135000108D185';
    transactionHttp.getTransactions([txHash1, txHash2]).subscribe(transaction => {
        console.log(transaction);
    }, error => {
        console.error(error);
    }, () => {
        console.log('done.');
    });

    transactionHttp.getTransactions([txId1, txId2]).subscribe(transaction => {
        console.log(transaction);
    }, error => {
        console.error(error);
    }, () => {
        console.log('done.');
    });
}

const getTransactionStatusOfTxHash = () => {
    const txHash = 'B802649FC96AA7DB62F398FDF587C4E719F67E292D9169EE8C13CB7D5CBA132A';
    transactionHttp.getTransactionStatus(txHash).subscribe(status => {
        console.log(status);
    }, error => {
        console.error(error);
    }, () => {
        console.log('done.');
    });
}

const getTransactionStatusesOfSetOfTxHashes = () => {
    const txHash1 = 'B802649FC96AA7DB62F398FDF587C4E719F67E292D9169EE8C13CB7D5CBA132A';
    const txHash2 = '7F6306020DC57AA06052EFF4C8B03E18CD19C39F966A9464C56666BD1309D62A';
    transactionHttp.getTransactionsStatuses([txHash1, txHash2]).subscribe(status => {
        console.log(status);
    }, error => {
        console.error(error);
    }, () => {
        console.log('done.');
    });
}


export {
    getTransactionInformationOfTxIdOrHash,
    getTransactionInformationOfSetOfTxIdsOrHashes,
    getTransactionStatusOfTxHash,
    getTransactionStatusesOfSetOfTxHashes,
}