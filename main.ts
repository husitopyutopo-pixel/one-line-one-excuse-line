// Output gate: the file written must contain UTF-8 text between 1 and 200 characters long,
// it must not consist only of whitespace, and it must read as one single sentence.
// Determinism: the same fixed constant is written on every run, with identical bytes each time.
// Nothing about the result depends on caller input, on any network request,
// on randomness, or on reading the system clock.
// Setup and write order: the program first creates the output directory if needed,
// and only then writes the constant to the output file, exactly once.
// No other file is written and no further output step follows.
// One Line, One Excuse: writes one original excuse sentence.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "We delayed the game because the hero met the final boss, quit on the spot, and now runs the tavern in the starter village instead.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
