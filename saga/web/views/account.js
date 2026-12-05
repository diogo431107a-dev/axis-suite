import { AVATARS } from "../data.js";
import { account } from "../net.js";
import { volume } from "../sound.js";
import { state } from "../state.js";
import { esc, noticeBar } from "./parts.js";

// Signing in or joining, the new password after a reset, and the Account page.

// The hero looks to pick from, for joining and for starting over.
function avatarPicker(pick) {
  return `<fieldset class="field" style="border:0;padding:0;margin:0">
    <span>Choose your look</span>
    <div class="avatar-pick">${AVATARS.map(
      (a) => `<label><input type="radio" name="avatar" value="${a.id}" ${a.id === pick ? "checked" : ""}>
      <span class="av"><canvas class="px" data-sprite="avatar:${a.id}" data-s="4"></canvas><span>${a.name}</span></span></label>`,
    ).join("")}</div>
  </fieldset>`;
}
// Sign in, or join with an invite code. Errors are written into the form's .form-err in place,
// so what was typed stays.
export function welcomeView() {
  const join = state.ui.authMode === "join";
  const form = join
    ? `<form id="join-form" class="welcome-form" autocomplete="off">
        <div class="field">
          <label for="j-invite">Invite code</label>
          <input class="text-in" id="j-invite" name="invite" required placeholder="SAGA-XXXX-XXXX" autocapitalize="characters" spellcheck="false">
        </div>
        <div class="add-form">
          <div class="field">
            <label for="j-user">Username <span class="hint-inline">(for signing in, never shown)</span></label>
            <input class="text-in" id="j-user" name="username" required minlength="3" maxlength="24" pattern="[A-Za-z0-9._\\-]+" autocomplete="username" autocapitalize="none" spellcheck="false">
          </div>
          <div class="field">
            <label for="j-pass">Password <span class="hint-inline">(10 characters or more)</span></label>
            <input class="text-in" id="j-pass" name="password" type="password" required minlength="10" maxlength="200" autocomplete="new-password">
          </div>
        </div>
        <div class="field">
          <label for="j-hero">Hero name <span class="hint-inline">(public, in the Hall of Fame)</span></label>
          <input class="text-in" id="j-hero" name="heroName" required maxlength="20" placeholder="e.g. Rowan the Steadfast">
        </div>
        ${avatarPicker("knight")}
        <span class="form-err" role="alert"></span>
        <button type="submit" class="btn primary">Begin</button>
      </form>`
    : `<form id="signin-form" class="welcome-form">
        <div class="add-form">
          <div class="field">
            <label for="s-user">Username</label>
            <input class="text-in" id="s-user" name="username" required autocomplete="username" autocapitalize="none" spellcheck="false">
          </div>
          <div class="field">
            <label for="s-pass">Password</label>
            <input class="text-in" id="s-pass" name="password" type="password" required autocomplete="current-password">
          </div>
        </div>
        <span class="form-err" role="alert"></span>
        <button type="submit" class="btn primary">Sign in</button>
      </form>`;
  return `<main class="welcome">
    <h1 class="welcome-title">HABITS<br>SAGA</h1>
    <p class="welcome-intro">Every habit you keep calls a companion out of the dark. Every deed done is a blow against the Dragon's brood. Who will lead them?</p>
    ${noticeBar()}
    <div class="filters" role="group" aria-label="Sign in or join">
      <button class="fchip" data-action="authMode" data-mode="signin" aria-pressed="${!join}">Sign in</button>
      <button class="fchip" data-action="authMode" data-mode="join" aria-pressed="${join}">Join with an invite</button>
    </div>
    <section class="win">${form}</section>
    <p class="example-note">${
      join
        ? "Joining needs an invite code from the keeper of this realm. Forgot your password later? Ask them for a new one."
        : "Forgot your password? Ask the keeper of this realm for a temporary one."
    } <button class="linkish" data-action="nav" data-view="fame">See the Hall of Fame</button></p>
  </main>`;
}

// After the owner resets a password, the player chooses a new one before playing on.
export function passwordView() {
  return `<main class="welcome">
    <h1 class="welcome-title">HABITS<br>SAGA</h1>
    <p class="welcome-intro">You signed in with a temporary password. Type it once more, then choose your own.</p>
    <section class="win">
      <form id="forced-password-form" class="welcome-form">
        ${passwordFields("f", true)}
        <span class="form-err" role="alert"></span>
        <button type="submit" class="btn primary">Save and continue</button>
      </form>
    </section>
  </main>`;
}
function passwordFields(prefix, withCurrent = false) {
  return `<div class="add-form">
    ${
      withCurrent
        ? `<div class="field full">
          <label for="${prefix}-cur">Current password</label>
          <input class="text-in" id="${prefix}-cur" name="current" type="password" required autocomplete="current-password">
        </div>`
        : ""
    }
    <div class="field">
      <label for="${prefix}-new">New password <span class="hint-inline">(10 characters or more)</span></label>
      <input class="text-in" id="${prefix}-new" name="next" type="password" required minlength="10" maxlength="200" autocomplete="new-password">
    </div>
    <div class="field">
      <label for="${prefix}-again">The same again</label>
      <input class="text-in" id="${prefix}-again" name="again" type="password" required minlength="10" maxlength="200" autocomplete="new-password">
    </div>
  </div>`;
}

export function accountView() {
  const p = account.player;
  return `<main style="display:flex;flex-direction:column;gap:16px;max-width:760px;width:100%;margin:0 auto">
    <div class="page-head">
      <div>
        <h1 class="page-title">Account</h1>
        <p class="page-sub">You sign in as <b>${esc(p.username)}</b>. Your hero, ${esc(p.heroName)}, is the name the Hall of Fame shows. Your game is saved on the server as you play, so you can carry on from any device.</p>
      </div>
      <button class="btn" data-action="signOut">Sign out</button>
    </div>
    <section class="win">
      <h2 class="sect">Sound</h2>
      <div class="slider"><label for="volume">Volume <output id="volume-v">${volume()}</output></label>
        <input type="range" id="volume" min="0" max="100" step="5" value="${volume()}" data-out="volume-v"></div>
      <p class="hint">Sounds play at this volume on this device. 0 is silent.</p>
    </section>
    <section class="win">
      <h2 class="sect">Change password</h2>
      <form id="password-form" class="welcome-form">
        ${passwordFields("p", true)}
        <div class="form-actions"><span class="form-err" role="alert"></span><button type="submit" class="btn primary">Change password</button></div>
      </form>
    </section>
    <section class="win">
      <h2 class="sect">Start over</h2>
      ${
        state.ui.confirmReset
          ? `<form id="hero-form" class="welcome-form" autocomplete="off">
          <p class="page-sub">A new hero starts from nothing: every companion, vice, task, item, foe and point of fame goes. Your account stays.</p>
          <div class="field">
            <label for="h-name">New hero name</label>
            <input class="text-in" id="h-name" name="heroName" required maxlength="20" value="${esc(p.heroName)}">
          </div>
          ${avatarPicker(p.avatar)}
          <div class="form-actions"><span class="form-err" role="alert"></span>
            <button type="button" class="btn" data-action="cancelReset">Keep my game</button>
            <button type="submit" class="btn danger">Start over</button></div>
        </form>`
          : `<div class="inn-row"><p class="inn-text">Leave this game behind and begin again with a new hero.</p>
          <button class="btn small danger" data-action="newCharacter">New character</button></div>`
      }
    </section>
    <section class="win">
      <h2 class="sect">Delete account</h2>
      <form id="delete-form" class="welcome-form">
        <p class="page-sub">Deletes your account, your game and your place in the Hall of Fame, for good.</p>
        <div class="field">
          <label for="d-pass">Your password</label>
          <input class="text-in" id="d-pass" name="password" type="password" required autocomplete="current-password">
        </div>
        <div class="form-actions"><span class="form-err" role="alert"></span><button type="submit" class="btn danger">Delete my account</button></div>
      </form>
    </section>
  </main>`;
}
