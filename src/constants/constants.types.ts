import type { ANIMATIONS, WEAPONS } from ".";

export type Animation = (typeof ANIMATIONS)[keyof typeof ANIMATIONS];

export type Weapon = (typeof WEAPONS)[keyof typeof WEAPONS];
