#!/usr/bin/python3

files = [
    ["files/demo/src/demo/utils/Config.ts",    "Examples:-Helper-Classes.md"],
    ["files/demo/src/demo/BasicFunctions.ts",  "Examples:-Basic-Funtions.md"],
    ["files/demo/src/demo/AccountGets.ts",     "Examples:-Get-Account-info.md"],
    ["files/demo/src/demo/BlockchainGets.ts",  "Examples:-Get-BlockChain-info.md"],
    ["files/demo/src/demo/MosaicGets.ts",      "Examples:-Get-Mosaic-info.md"],
    ["files/demo/src/demo/NamespaceGets.ts",   "Examples:-Get-Namespace-info.md"],
    ["files/demo/src/demo/NetworkInfoGets.ts", "Examples:-Get-Network-info.md"],
    ["files/demo/src/demo/TransactionGets.ts", "Examples:-Get-Transactions-info.md"],

    ["files/demo/src/demo/transactions/ModifyMultisigAccountTransactionExample.ts", "Modify-multisig-account-transaction.md"],
    ["files/demo/src/demo/transactions/MosaicDefinitionTransactionExample.ts",      "Mosaic-definition-transaction.md"],
    ["files/demo/src/demo/transactions/MosaicSupplyChangeTransactionExample.ts",    "Mosaic-supply-change-transaction.md"],
    ["files/demo/src/demo/transactions/RegisterNamespaceTransactionExample.ts",     "Register-namespace-transaction.md"],
    ["files/demo/src/demo/transactions/TransferTransactionExample.ts",              "Transfer-Transaction.md"],
    ["files/demo/src/demo/transactions/ExchangeTransactionExample.ts", "Exchange-transactions-example.md"],

    ["files/demo/src/demo/transactions/AggregateBondedTransactionExample.ts", "Aggregate-complex-example.md"],
    ["files/demo/src/demo/transactions/SecretLockSecretHashExample.ts", "Secret-complex-example.md"],

    ["files/demo/src/demo/websocket/websocket.ts", "Websocket.md"]
]

for (source, destination) in files:
    s = open(source, "r")
    d = open(destination, "w")
    d.write("```typescript\n")
    d.write(s.read())
    d.write("```\n")
    d.close()
    s.close()
