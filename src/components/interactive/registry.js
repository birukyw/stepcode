import m11 from './puzzles/m1-1';
import m12 from './puzzles/m1-2';
import m13 from './puzzles/m1-3';
import m14 from './puzzles/m1-4';
import m15 from './puzzles/m1-5';
import m16 from './puzzles/m1-6';
import m17 from './puzzles/m1-7';
import m21 from './puzzles/m2-1';
import m22 from './puzzles/m2-2';
import m23 from './puzzles/m2-3';
import m24 from './puzzles/m2-4';
import m25 from './puzzles/m2-5';
import m26 from './puzzles/m2-6';
import w11 from './puzzles/w1-1';
import w12 from './puzzles/w1-2';
import w13 from './puzzles/w1-3';
import w14 from './puzzles/w1-4';
import w15 from './puzzles/w1-5';
import w21 from './puzzles/w2-1';
import w22 from './puzzles/w2-2';
import w23 from './puzzles/w2-3';
import w24 from './puzzles/w2-4';
import w25 from './puzzles/w2-5';
import w26 from './puzzles/w2-6';
import w31 from './puzzles/w3-1';
import w32 from './puzzles/w3-2';
import w33 from './puzzles/w3-3';

// Lesson id -> puzzle config. Track 1 (Foundations) and Track 2 (DSA) are covered module by module.
// Note: the design playbook numbers DSA as Track 3; on CodeTemar it is Track 2 (lessons 2.x.y).
export const PUZZLES = { ...m11, ...m12, ...m13, ...m14, ...m15, ...m16, ...m17, ...m21, ...m22, ...m23, ...m24, ...m25, ...m26, ...w11, ...w12, ...w13, ...w14, ...w15, ...w21, ...w22, ...w23, ...w24, ...w25, ...w26, ...w31, ...w32, ...w33 };
