import { getMosaicInformation, getMosaicNames, transferTransactionExample, subscribeNewBlock, registerNamespaceTransactionExample, registerSubnamespaceTransactionExample, mosaicDefinitionTransactionExample, modifyMultisigAccountTransactionExample } from "./demo";
import { getNamespaceInformation, getNamespacesAnAccountOwns, getReadableNamesForSetOfNamespaces, getNamespacesMultipleAccountsOwn } from "./demo/NamespaceGets";
import { NamespaceHttp, NamespaceId, Account, NetworkType, MosaicHttp, AccountHttp, MosaicId } from "tsjs-xpx-chain-sdk";
import { mosaicSupplyChangeTransactionExample } from "./demo/transactions/MosaicSupplyChangeTransactionExample";

const namespaceHttp = new NamespaceHttp('http://localhost:3000');
const mosaicHttp = new MosaicHttp('http://localhost:3000');
const accountHttp = new AccountHttp('http://localhost:3000');

modifyMultisigAccountTransactionExample()
