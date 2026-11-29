# Nook product and architecture

## What is Nook?

Nook is a local-first password manager. A **personal cluster** is a group of devices that belong to one person. A **keyring** links those devices. Each device keeps an encrypted copy of the same vault and can open it offline.

During local setup, the first device generates its own key pair. Nook automatically creates the keyring and the first vault. To link another device, the owner connects their **personal cloud storage** account. The account stores the keyring and an encrypted copy of the vault. Linked devices sync changes through that account when they’re online.

- **Device keys.** Each device generates its own key pair and keeps its private key.
- **Keyring.** A keyring is a Nook account. It lists the public key of each device in the cluster. When a phone joins a laptop’s cluster, the keyring holds both public keys.
- **Vaults.** Each vault is an encrypted YAML file. If a laptop is lost, a linked phone can still open its own copy.
- **Personal cloud storage.** Examples include Dropbox, Google Drive and iCloud Drive.

## Vault file format

The YAML file contains two kinds of data.

1. **An encrypted copy of the data encryption key (DEK) for each keyring member.** Each copy contains the same vault DEK encrypted with that device’s public key.
2. **Encrypted password records.** The vault’s DEK encrypts the password records. All members use the same encrypted records.

To open its local vault, a device uses its private key to decrypt its copy of the DEK, then uses the DEK to decrypt the records.

## Storage and sync

- **Devices** store the encrypted vault locally. Offline, each opens the last version it received.
- **Changes flow both ways.** Either device encrypts a change locally and uploads it when online. The other device retrieves it through the same cloud account and updates its own copy.
- **Open production decisions** include how to authorize a new device, revoke a device and resolve conflicting vault edits.

## Device membership

- **Generate the first device’s key pair.** The private key stays on the device. Nook creates a local keyring with the public key as its first entry and initializes the first encrypted vault with a copy of the DEK encrypted for that public key.
- **Connect personal cloud storage.** The account holds the keyring and encrypted vault. The member count stays at one.
- **Invite another device.** After connecting personal cloud storage, the owner generates a join link and opens it on the other device. Membership changes when the device joins.
- **Link another device.** The joining device uses the same personal cloud account. Its public key joins the keyring. The device gets its own offline copy of the same vault through the owner’s cloud account.
