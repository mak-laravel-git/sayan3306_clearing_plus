/**
 * Account deletion is switched off for now: nobody can erase their account. The API enforces it
 * (ACCOUNT_ERASURE_ENABLED=false); this flag only hides the forms. Set both to true to open it again.
 */
export const ACCOUNT_ERASURE_ENABLED = false;

export const ACCOUNT_ERASURE_PAUSED_MESSAGE =
  "Account deletion is temporarily unavailable. If you need your account removed, contact the Clearing+ team.";
