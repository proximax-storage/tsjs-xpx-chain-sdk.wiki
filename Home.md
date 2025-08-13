ProximaX Blockchain SDK for Typescript Javascript

checkout [Examples](https://github.com/proximax-storage/tsjs-xpx-chain-sdk/wiki/Examples)

## Latest version 

Starting at v0.11.0, this SDK will support newer Sirius Chain transaction type. You will need to specify account is of version 1 or 2, different account version will use different Derivation Scheme which result in different public key, address and signature.

| Account Version | Derivation Scheme |
| :-------- | :------- |
| 1 | Ed25519Sha3 |
| 2 | Ed25519Sha2 |

Account and PublicAccount - you can create account with v1 or v2, account existing previously is v1
You must specify both version for Account and PublicAccount to be enable to signature verification, so it affect cosignature and encrypt/decrypt messsage.


## LTS version

v0.10.9 and onward will be LTS version to support the Sirius Chain before the upgrade.

Account and PublicAccount will be defaulted to version 1
