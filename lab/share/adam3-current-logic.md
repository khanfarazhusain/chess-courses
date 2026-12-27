# Adam 3.0: current logic (lab ka best version, 2664/2700)

App aur PC me abhi purana version hai. Yeh lab wala hai.

## 1. Candidates
- Koi filter nahi. Har legal chaal (average lagbhag 33) jaanchi jaati hai.
- Har chaal ke jawab me saamne wale ki har legal chaal dekhi jaati hai.
- Chhantai ginti ke baad hoti hai, pehle se nahi.

## 2. Depth (kadam dar kadam)
"Aage ki chaal" = root chaal aur unke jawab ke baad meri aur chaalein.

| Kadam | Kaunsi chaalein | Aage ki chaal |
|---|---|---|
| Chhantai | sab | 1. Best se 5.0 se zyada peeche wali hata di jaati hain |
| 2 | bachi hui sab | 2 |
| 3 | best se 1.2 ke andar, max 8 | 3 |
| 4 | wahi sab | 4 |
| 5 | agar ab bhi barabar | 5 |

- Endgame: kings aur pawns ke alawa max 2 piece hon to +2 chaal, sirf king aur pawn hon to +4.
- Jab gehrai 3 ya zyada ho, aakhri chaal me sirf check, capture aur threat dekhi jaati hai.
- Check extension: meri check wali chaal (ply 5 tak) gehrai nahi ghataati. Unka check wala jawab (ply 7 tak) ek chaal aur deta hai.
- Time limit: 90 second per position. Nodes ki koi fixed limit nahi.

## 3. Quiescence (shaant hone tak)
- Ginti ke aakhir me captures, promotion, 7th rank tak pawn push aur kuch checks chalte rehte hain.
- Quiet check har taraf 2 tak (aakhri step ke andar 1).
- Nuqsaan wala capture aage nahi gina jaata.
- Chup follow-up (Re4 jaisi) quiescence me nahi aati. Woh upar wali gehrai me aati hai.

## 4. Leaf position ka score
- Material: pawn 1, knight 3, bishop 3, rook 5, queen 9.
- Passed pawn: 5th rank +0.5, 6th +1.5, 7th +3.5.
- King ke paas attack hua har square: 0.6.
- Rule of the square (pakda na ja sake wala pawn): +5.
- Mate, stalemate, repetition aur 50 move draw.
- Pin, trap, mobility, piece activity: score me nahi hain.

## 5. Barabar chaalein (tie-break, isi order me)
1. Unke king ke aas paas zyada attack
2. Unke paas kam jawab
3. Chaal zyada aage
4. Mate ki dhamki
5. Ek chaal wali ginti behtar
6. Achhe jawab kam
7. Centre ke paas

## 6. Human-constraint budget
Abhi koi budget nahi hai. Adam ek position me itni ginti karta hai jo insaan poori nahi kar sakta.

Prastaav (aap badal sakte hain):
- Candidates: 6 tak
- Depth: forcing line shaant hone tak, plus 1 chup follow-up har line me
- Evaluation: mate, material, passed pawn, rule of the square, king ke paas attack

## 7. Testing loop
Haan. Aap rule dein, main ise chalaunga:
- 2700 puzzles (file all-2700-puzzles)
- Ek naya unseen set (Lichess se taaza, jo rules banate waqt nahi dekha gaya)
- Report: sahi chaal candidates me kitni baar, kitne solve, average candidates, aur kaunse bigde

## Files
- adam-method.js: steps, tie-break, candidates
- adam-method-best.c: ginti, quiescence, score (isse banaya gaya wasm current best se byte-by-byte same hai)
- adam-search-board.c: board aur move generator
