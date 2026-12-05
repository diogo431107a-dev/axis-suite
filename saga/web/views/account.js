import { AVATARS, HERO_NAME_MAX } from "../data.js";
import { account } from "../net.js";
import { volume } from "../sound.js";
import { state } from "../state.js";
import { esc, noticeBar } from "./parts.js";

// The first visit's hero creation, the page for when Saga can't load, and the Account page.
// Signing in and out is Heimdall's.

// The hero looks to pick from, for the first hero and for starting over.
function avatarPicker(pick) {
  return `<fieldset class="field" style="border:0;padding:0;margin:0">
    <span>Choose your look</span>
    <div class="avatar-pick">${AVATARS.map(
      (a) => `<label><input type="radio" name="avatar" value="${a.id}" ${a.id === pick ? "checked" : ""}>
      <span class="av"><canvas class="px" data-sprite="avatar:${a.id}" data-s="4"></canvas><span>${a.name}</span></span></label>`,
    ).join("")}</div>
  </fieldset>`;
}
// The name field, for the first hero and for starting over.
function heroNameField(id, label, value = "") {
  return `<div class="field">
    <label for="${id}">${label} <span class="hint-inline">(up to ${HERO_NAME_MAX} letters, in the Hall of Fame)</span></label>
    <input class="text-in" id="${id}" name="heroName" required maxlength="${HERO_NAME_MAX}" value="${esc(value)}" placeholder="e.g. Rowan, Breaker of Idle Mornings" autocomplete="off">
  </div>`;
}

// A signed-in player's first visit: they name their hero. Errors are written into the form's
// .form-err in place, so what was typed stays.
export function welcomeView() {
  return `<main class="welcome">
    <h1 class="welcome-title">HABITS<br>SAGA</h1>
    <p class="welcome-intro">Every habit you keep calls a companion out of the dark. Every deed done is a blow against the Dragon's brood. Who will lead them?</p>
    ${noticeBar()}
    <section class="win">
      <form id="create-hero-form" class="welcome-form" autocomplete="off">
        <p class="page-sub">Choose the name the Hall of Fame will remember. It is all anyone else sees of you here.</p>
        ${heroNameField("c-hero", "Hero name")}
        ${avatarPicker("knight")}
        <span class="form-err" role="alert"></span>
        <button type="submit" class="btn primary">Begin</button>
      </form>
    </section>
  </main>`;
}

// Saga couldn't be reached, or the game couldn't be loaded.
export function troubleView() {
  return `<main class="welcome">
    <h1 class="welcome-title">HABITS<br>SAGA</h1>
    ${noticeBar()}
    <button class="btn primary" data-action="reload">Try again</button>
  </main>`;
}

export function accountView() {
  const p = account.player;
  return `<main style="display:flex;flex-direction:column;gap:16px;max-width:760px;width:100%;margin:0 auto">
    <div class="page-head">
      <div>
        <h1 class="page-title">Account</h1>
        <p class="page-sub">Your hero, ${esc(p.heroName)}, is the name the Hall of Fame shows. Your game is saved on the server as you play, so you can carry on from any device.</p>
      </div>
      <a class="btn" href="${esc(account.accountUrl)}" title="Your account and sign-in, in Heimdall">Sign-in and sign out</a>
    </div>
    <section class="win">
      <h2 class="sect">Sound</h2>
      <div class="slider"><label for="volume">Volume <output id="volume-v">${volume()}</output></label>
        <input type="range" id="volume" min="0" max="100" step="5" value="${volume()}" data-out="volume-v"></div>
      <p class="hint">Sounds play at this volume on this device. 0 is silent.</p>
    </section>
    <section class="win">
      <h2 class="sect">Start over</h2>
      ${
        state.ui.confirmReset
          ? `<form id="hero-form" class="welcome-form" autocomplete="off">
          <p class="page-sub">A new hero starts from nothing: every companion, vice, task, item, foe and point of fame goes.</p>
          ${heroNameField("h-name", "New hero name", p.heroName)}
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
      <h2 class="sect">Delete your hero</h2>
      <form id="delete-form" class="welcome-form" autocomplete="off">
        <p class="page-sub">Deletes your hero, your game and your place in the Hall of Fame, for good. Your Heimdall account stays, and you can make a new hero.</p>
        <div class="field">
          <label for="d-name">Type your hero's name to confirm</label>
          <input class="text-in" id="d-name" name="heroName" required autocomplete="off" spellcheck="false">
        </div>
        <div class="form-actions"><span class="form-err" role="alert"></span><button type="submit" class="btn danger">Delete my hero</button></div>
      </form>
    </section>
  </main>`;
}
