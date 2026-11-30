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

## Building a personal cluster

Nook’s setup teaches how to build a personal cluster, from the first device’s vault to a second device with its own encrypted copy. One invitation links the two parts of setup.

**On the first device**

1. **Set up the device.** It generates its key pair. Nook creates the keyring, adds the device’s public key and creates the first encrypted vault.
2. **Connect personal cloud storage.** Choose a provider and sign in. This account holds the keyring and encrypted vault for the devices to sync.
3. **Generate the join link.** Take the link to the second device by scanning its QR code there or sending the link. The first device waits for the updated keyring to confirm a new member. Opening the link and preparing the second device are local actions.

**On the second device**

4. **Set up the second device.** Opening the invitation brings the owner here. Like the first device, this device generates its own key pair. It will join the existing vault.
5. **Sign in to the same cloud account and join.** The invitation identifies the provider from step 2. Once authorized, it joins the keyring and saves an encrypted vault copy from that account. Both devices can now open their local copies.

For each additional device, repeat steps 3–5. Each join adds one public key to the same keyring and gives that device its own offline vault copy.
