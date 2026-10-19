export const canListFarm = (verified: boolean) => verified;
export const canSaveBatchResponse = (verified: boolean, accepted: boolean) => !accepted || verified;