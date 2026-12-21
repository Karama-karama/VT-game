import { generateSecret } from "@vt/game";
import { createGame, type Game } from "@vt/game";
import { loadGame, saveGame } from "./storage";

export function newGame(): Game {
  return createGame(generateSecret(), crypto.randomUUID(), Date.now());
}

// Home → "Jouer": keep an unfinished game, otherwise start a fresh one
export function startOrResumeGame() {
  if (loadGame()?.status === "playing") return;
  saveGame(newGame());
}