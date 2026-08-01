import { CONTRACT_VERSION } from '@env';
export class UnsupportedContractError extends Error {
  constructor(public receivedVersion: string) {
    super(
      `Unsupported CMS Contract Version: Expected '${CONTRACT_VERSION}', received '${receivedVersion}'.`
    );
    this.name = 'UnsupportedContractError';
  }
}