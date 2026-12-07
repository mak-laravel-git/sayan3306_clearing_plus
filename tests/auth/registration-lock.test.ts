import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { isLockedPlayerPath } from "../../lib/nav/registration-lock.ts";

describe("pages a player cannot open before approval", () => {
  it("locks the recruitment and profile pages and anything below them", () => {
    for (const path of ["/player/claims", "/player/claims/CLM-1", "/player/messages", "/player/videos", "/player/job-plus", "/player/profile"]) {
      assert.equal(isLockedPlayerPath(path), true, path);
    }
  });

  it("keeps the registration, papers, guardians, payments and hub open", () => {
    for (const path of ["/player", "/player/registration", "/player/documents", "/player/guardians", "/player/payments", "/player/verification", "/account/privacy"]) {
      assert.equal(isLockedPlayerPath(path), false, path);
    }
  });

  it("does not lock a page that only starts with the same letters", () => {
    assert.equal(isLockedPlayerPath("/player/claimsXYZ"), false);
  });
});
