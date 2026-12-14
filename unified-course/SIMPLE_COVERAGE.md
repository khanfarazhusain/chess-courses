# Simple edition: coverage report

Each lesson's theory is rewritten as short points in easy words (`unified-course/simple/U###.json`). `tools/verify_simple.py` checks every lesson: every original point is listed in its coverage map with each of its ideas and the new point that holds it, every move, square, number and quoted phrase of the original is still in that new point, every new point holds at least one original idea, and no course reference is left in the text.

Lessons rewritten: **13 of 234**. Errors: **0**.

Totals: 44 original points → 107 new points; 331 ideas mapped; 157 hard facts checked; 41,304 → 40,219 characters.

| Lesson | Title | Original points | New points | Ideas mapped | Hard facts | Characters before → after | Check |
|---|---|---:|---:|---:|---:|---|---|
| U003 | The board, the pieces and the starting position | 2 | 5 | 18 | 23 | 1,973 → 1,940 | pass |
| U004 | How the pawn moves and captures | 2 | 8 | 23 | 15 | 3,288 → 3,313 | pass |
| U005 | Pawn promotion | 1 | 4 | 10 | 5 | 1,495 → 1,412 | pass |
| U006 | En passant | 2 | 7 | 19 | 33 | 2,292 → 2,202 | pass |
| U007 | How the king moves, attacks and captures | 2 | 5 | 15 | 0 | 1,830 → 1,759 | pass |
| U008 | How the queen, rook and bishop move | 1 | 4 | 9 | 13 | 1,567 → 1,506 | pass |
| U009 | How the knight moves and captures | 1 | 6 | 9 | 2 | 1,597 → 1,608 | pass |
| U010 | Check, the three defences, and checkmate | 1 | 5 | 14 | 0 | 1,869 → 1,760 | pass |
| U011 | Castling | 1 | 6 | 12 | 7 | 1,735 → 1,715 | pass |
| U012 | Stalemate and how not to throw away a win | 1 | 4 | 10 | 6 | 1,526 → 1,453 | pass |
| U013 | King and queen against king: the patterns and the shrinking box | 2 | 10 | 26 | 7 | 3,807 → 3,691 | pass |
| U014 | King and rook against king: box method and king method | 3 | 18 | 44 | 11 | 7,511 → 7,137 | pass |
| U030 | The pin: absolute and relative | 25 | 25 | 122 | 35 | 10,814 → 10,723 | pass |

## Ideas hidden on purpose (course references and notes about the source files)

These stay in the lesson files and the source data; the app does not show them.

- U003 · U003.p1: reference ids G35, P1
- U003 · U003.p2: reference ids K30, P5, G33, G32; limit: nothing contradicts a notes id
- U004 · U004.p1: limit: P10 same rule in principle form; no contradiction; N14 id
- U005 · U005.p1: references P10, G33, P9; limit: no contradiction of notes id
- U006 · U006.p1: references L2, P5, N14; limit: no contradiction of notes id
- U006 · U006.p2: player names Karpov-Kolosowski, course 4 lecture 77
- U007 · U007.p1: notes K29; lecture exercises
- U007 · U007.p2: limit: K29, K30 are the principles
- U008 · U008.p1: Q27, Q28 decide when she enters; no contradiction
- U009 · U009.p1: references L7, N13, L9, N16, N14; limit
- U010 · U010.p1: references L5, L6, L9; the knight comes later; lecture exercises
- U011 · U011.p1: references K29, L9; notes
- U012 · U012.p1: reference L9 defines mate; the lecture shows
- U013 · U013.p1: references L6, L13, L11, K30
- U013 · U013.p2: references L12, L11, L5; lecture
- U014 · U014.p1: references L13, L12, L11
- U014 · U014.p2: references L14, L13; lecture's driving sequence never offers it

Not rewritten yet (221): U001, U002, U015, U016, U017, U018, U019, U020, U021, U022, U023, U024, U025, U026, U027, U028, U029, U031, U032, U033, U034, U035, U036, U037, U038, U039, U040, U041, U042, U043, U044, U045, U046, U047, U048, U049, U050, U051, U052, U053, U054, U055, U056, U057, U058, U059, U060, U061, U062, U063, U064, U065, U066, U067, U068, U069, U070, U071, U072, U073, U074, U075, U076, U077, U078, U079, U080, U081, U082, U083, U084, U085, U086, U087, U088, U089, U090, U091, U092, U093, U094, U095, U096, U097, U098, U099, U100, U101, U102, U103, U104, U105, U106, U107, U108, U109, U110, U111, U112, U113, U114, U115, U116, U117, U118, U119, U120, U121, U122, U123, U124, U125, U126, U127, U128, U129, U130, U131, U132, U133, U134, U135, U136, U137, U138, U139, U140, U141, U142, U143, U144, U145, U146, U147, U148, U149, U150, U151, U152, U153, U154, U155, U156, U157, U158, U159, U160, U161, U162, U163, U164, U165, U166, U167, U168, U169, U170, U171, U172, U173, U174, U175, U176, U177, U178, U179, U180, U181, U182, U183, U184, U185, U186, U187, U188, U189, U190, U191, U192, U193, U194, U195, U196, U197, U198, U199, U200, U201, U202, U203, U204, U205, U206, U207, U208, U209, U210, U211, U212, U213, U214, U215, U216, U217, U218, U219, U220, U221, U222, U223, U224, U225, U226, U227, U228, U229, U230, U231, U232, U233, U234
