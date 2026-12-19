"""Opening Phase - Part 5: Opening Training (T01-T08)."""
import chess


def L(id, title, sec, pts, line, quiz):
    """Training lessons teach method, not one fixed opening line: no auto line slides/examples."""
    return {'id': id, 'title': title, 'sec': sec, 'pts': pts, 'walk': [], 'ex': [], 'quiz': quiz}


def _ex(prefix, san, t, task, why):
    b = chess.Board()
    for s in prefix.split():
        b.push_san(s)
    mv = b.parse_san(san)
    return {'t': t, 'task': task, 'why': why, 'kind': 'move', 'fen': b.fen(),
            'ans': [mv.uci()], 'flip': b.turn == chess.BLACK}


def Q(q, a, o, why):
    return {'q': q, 'a': a, 'o': o, 'why': why}


LESSONS = [
L('T01', 'Meeting Strange and Rare Lines', 'Opening training: strange lines',
  [
   "What counts as a strange line\n- A move or a line that is not in your opening files.\n- It is often weak, but it can be tricky.\n- Do not try to refute it in one move.\n- Many strange lines are not in the 82-entry catalog.",
   "The four rules\n- Follow the opening principles: centre, development, king safety.\n- Take the centre if the opponent ignores it.\n- Punish a loose piece or a weak king.\n- Do not chase pawns or win a pawn at the cost of development.",
   "Examples\n- 1.e4 e5 2.Nf3 Qe7: the queen blocks the bishop f8 and the king. Play Bc4, Nc3, d4 and O-O.\n- 1.e4 e5 2.Nf3 f6: the Damiano Defence. Take e5 and attack with Qh5+.\n- 1.e4 e5 2.Nf3 d5: the Elephant Gambit. Take the pawn with exd5 and develop with Nc3.\n- 1.d4 e5: the Englund Gambit. Take with dxe5, give the pawn back if needed, and develop fast.",
   "When the line is not in your files\n- Look at the position, not the name.\n- Ask: what does this move weaken or leave undefended?\n- Play natural moves and keep your lead in development.\n- After the game, add the line to your files if it is sound.",
  ],
  'e4 e5 Nf3 Qe7 Bc4 Nc6 Nc3 Nf6 d3 d6 O-O',
  [
   Q('What should you do against a strange opening move?', 'Follow the opening principles and take the centre',
     ['Copy the opponent move by move', 'Start a pawn attack at once', 'Trade queens as fast as possible'],
     'Strange moves usually break a principle. A calm, principled reply keeps your advantage.'),
   Q('After 1.e4 e5 2.Nf3 Qe7, what is the problem for Black?', 'The queen blocks the bishop f8 and the king',
     ['Black loses the e5 pawn at once', 'Black has no legal moves', 'The knight c6 is trapped'],
     'The queen on e7 takes the square of the bishop f8 and slows down castling.'),
   Q('Why is 2...f6 (Damiano Defence) bad?', 'It weakens the king and loses time',
     ['It wins the e5 pawn', 'It frees the bishop c8', 'It attacks the knight with a piece'],
     'After 3.Nxe5 fxe5 4.Qh5+ Black loses material and the king is exposed.'),
   Q('After 1.e4 e5 2.Nf3 d5, what is the best move for White?', 'exd5',
     ['Nxe5', 'Bc4', 'd3'],
     'White takes the offered pawn with the e-pawn and keeps a lead in development.'),
   Q('What should you look at first when the opponent plays a new move?', 'What the move weakens or leaves undefended',
     ['The name of the opening', 'The colour of the opponent king', 'How many moves are left'],
     'The principles are the same in every opening: centre, development, king safety, loose pieces.'),
  ]),

L('T02', 'Deeper Theory: Move 20-25, Sidelines and Transpositions', 'Opening training: deep theory',
  [
   "What expert theory means\n- You know the main line to move 20-25, not only to move 10.\n- You know the main sidelines: the 2-4 alternatives that good players play.\n- You know transpositions: the same position reached by different move orders.\n- Very rare moves go to the strange-lines lesson (T01), not to your deep file.",
   "How to study one opening deep\n- Start with the main line and the plans.\n- Add one sideline at a time. Do not learn five sidelines in one day.\n- For each line, write the plan, not only the moves.\n- Check every line with a database and an engine.\n- Play model games: watch how the plans work in real games.",
   "Transpositions\n- A transposition is the same position reached by a different move order.\n- Example: White plays d4, Nf3, c4, g3, Bg2, O-O. Black plays ...Nf6, ...e6, ...d5, ...Be7, ...O-O. The Catalan can also come after 1.Nf3, 1.c4, 1.g3.\n- Learn the pawn structure and the piece placement, not only the move order.\n- One line can meet ten move orders.",
   "How to remember it\n- Review at 1 day, 3 days, 7 days, 14 days and 30 days (spaced repetition).\n- Cover the moves and recall the line aloud or on a board.\n- Mix old lines with new lines in each review.\n- Stop and fix mistakes at once.",
  ],
  'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Nb8 d4 Nbd7 Nbd2 Bb7 Bc2 Re8 Nf1 Bf8 Ng3 g6',
  [
   Q('How deep should expert opening theory go?', 'To move 20-25 with the key sidelines',
     ['To move 4 only', 'To the endgame only', 'To move 50 in every variation'],
     'Level 5 goes to move 15-20. Expert study goes deeper: move 20-25 and the key sidelines.'),
   Q('What is a transposition?', 'The same position reached by a different move order',
     ['A pawn that changes file', 'A trade of queens', 'A line that loses a pawn'],
     'Move order can change, but the position can be the same. Learn the structure.'),
   Q('Which is the best way to study a deep line?', 'Learn the plan, check it with a database, and play model games',
     ['Memorise every move without ideas', 'Copy engine moves you do not understand', 'Study only the first 3 moves'],
     'Moves without plans are easy to forget and hard to use in a game.'),
   Q('What is spaced repetition?', 'Reviewing a line after 1, 3, 7, 14 and 30 days',
     ['Learning a line once and never again', 'Playing 100 blitz games in a day', 'Reading a book in one sitting'],
     'The time between reviews grows each time you remember the line right.'),
   Q('What do you do with very rare lines?', 'Use the general principles and the strange-lines lesson',
     ['Learn every rare line to move 25', 'Ignore them and lose on time', 'Play only engine moves'],
     'Rare lines are not worth deep study. The principles in T01 give the answer.'),
  ]),

L('T03', 'Using Databases and Engines', 'Opening training: tools',
  [
   "What the tools are\n- A database is a big collection of real games. You can see which moves good players play and how often they win.\n- An engine is a computer program that calculates moves. Stockfish is a free strong engine.\n- A database shows what people play. An engine shows what is strong in this position.",
   "Build an opening file\n- Make one file for White and one for Black.\n- Write the line, the plan, the traps and the main replies.\n- Use one page per opening. Note the date of your last check.\n- Keep the file short: 15-20 moves and the key ideas.",
   "Check a line\n- Play your line on a board and check every move is legal.\n- Ask the engine: is the position equal, better or worse?\n- Check the database: how often do masters play it, and what is the score?\n- If the database has only a few games, the line is rare. Do not trust it deeply.",
   "Find new ideas\n- Look for moves that are rare but score well.\n- Compare your line with a model game.\n- Do not copy engine moves you do not understand.\n- Use the engine to check, not to play for you. In a game, you must know the plan.",
  ],
  'd4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5 Nf3 c5 O-O Nc6',
  [
   Q('What does a database show you?', 'Which moves real players play and their results',
     ['The best move in every position with no doubt', 'The rules of chess', 'The opponent next move'],
     'A database is a collection of real games. It shows what people play and how it scores.'),
   Q('What is an engine?', 'A computer program that calculates moves and evaluates positions',
     ['A list of opening names', 'A collection of old games', 'A chess clock'],
     'An engine calculates. A database stores games.'),
   Q('What should an opening file hold?', 'The line, the plans, the traps and the main replies',
     ['Only the move list with no ideas', 'Every game ever played', 'Only engine numbers'],
     'A short file with lines and plans is easy to review and use.'),
   Q('What do you do if a line has only a few games in the database?', 'Treat it as rare and do not trust it deeply',
     ['Play it in every game', 'Ignore the engine result', 'Delete all your files'],
     'Few games means little evidence. Use the opening principles instead.'),
   Q('What is the right use of an engine?', 'Check your lines and your ideas; do not let it play for you',
     ['Copy its moves in every game without thinking', 'Use it to prove you are right', 'Never use it'],
     'You must understand the plan. The engine is a checker, not a teacher of ideas.'),
  ]),

L('T04', 'Memory and Review', 'Opening training: memory',
  [
   "Why lines are forgotten\n- A line is a chain of moves. Without review, the chain breaks.\n- Learning many lines in one day does not work.\n- You remember better when you recall the line, not when you read it again.",
   "Spaced repetition\n- Review a new line after 1 day, 3 days, 7 days, 14 days and 30 days.\n- If you get it wrong, review it sooner.\n- Mix old and new lines in the same review.\n- The app's revision cards use this schedule for every point and example.",
   "Active recall\n- Cover the moves. Say the next move aloud, or play it on a board.\n- Explain the plan in one sentence. If you cannot, you do not know the line yet.\n- Group lines by idea: same plan, same pawn structure, same tactic.\n- Practise the line from both sides, not only your side.",
   "Fix mistakes\n- Keep a list of the lines you forget.\n- Review that list more often.\n- Play the line in a game after you study it.\n- Sleep and rest help memory. Short study every day beats one long session.",
  ],
  'e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 d6 c3 O-O',
  [
   Q('What is spaced repetition?', 'Reviewing at growing gaps: 1, 3, 7, 14 and 30 days',
     ['Reading the line ten times in one hour', 'Never reviewing again', 'Reviewing only the day before a game'],
     'Growing gaps make the memory strong with less work.'),
   Q('What is active recall?', 'Cover the moves and try to say or play the next move',
     ['Read the line again and again', 'Listen to a video', 'Copy the moves from a book'],
     'Trying to remember is what builds memory.'),
   Q('What should you do if you forget a line?', 'Review it sooner and add it to your mistake list',
     ['Never study it again', 'Study five new lines instead', 'Ignore it'],
     'Mistakes show where your memory is weak. Fix them first.'),
   Q('How do you know you know a line?', 'You can play it from both sides and explain the plan',
     ['You read it once', 'You know its name only', 'You can copy it from a book'],
     'If you can explain the plan, you can use the line in a game.'),
   Q('Which is better for memory?', 'Short study every day',
     ['One long study once a month', 'Only study new lines, never review', 'Study during a game'],
     'Small daily study with review keeps the lines in your memory.'),
  ]),

L('T05', 'Practice in Real Games', 'Opening training: practice',
  [
   "Play the line in real games\n- Pick one opening for White and one for Black.\n- Play them in slow games first, then in fast games.\n- Do not change openings every game. Repetition builds skill.",
   "After each game\n- Find the last move of the opening that you knew.\n- Mark the move where you left your theory.\n- Check with an engine: was your new move good? What was better?\n- Write the new position in your file.",
   "Build a habit\n- Review every game you play, even the wins.\n- Play longer games when you learn a new line.\n- Use the Practice tab for the course examples of your opening.\n- Keep a small log: date, opening, result, what to fix.",
   "What to track\n- How many moves of the main line you played right.\n- Where you spent your time.\n- Your mistakes: a forgotten move, a missing plan, a trap.\n- Your progress every 10 games.",
  ],
  'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3 Be7 O-O O-O',
  [
   Q('What should you do after a game where you left your opening theory?', 'Mark the move and check with an engine what was better',
     ['Delete the game', 'Change your whole repertoire', 'Ignore it and play blitz'],
     'The moment you leave theory is the most important part of the game to review.'),
   Q('How many openings should a beginner play at first?', 'One for White and one for Black',
     ['Ten for White and ten for Black', 'A new one every game', 'None, only study theory'],
     'Repetition in real games builds skill faster than many different openings.'),
   Q('When is a good time to play a new line in a fast game?', 'After you have studied it and played it in slower games',
     ['Before you learn it', 'Only in tournaments', 'Never'],
     'Fast games test what you already know. They are not the place to learn a new line.'),
   Q('What should your game log hold?', 'Date, opening, result and what to fix',
     ['Only the result', 'The opponent name only', 'Nothing'],
     'A short log shows your progress and your repeated mistakes.'),
   Q('What is the best way to use the Practice tab?', 'Practise the examples of the opening you are learning',
     ['Only solve random puzzles', 'Skip practice', 'Use it for endgames only'],
     'Practice links your opening lessons to real positions.'),
  ]),

L('T06', 'Practical Opening Skills', 'Opening training: practical play',
  [
   "Time in the opening\n- Play your first 8-10 moves quickly if you know them.\n- Do not spend 20 minutes on move 5.\n- When the opponent plays a new move, stop and think.\n- A good plan is worth more than a long think about a known move.",
   "When to leave theory\n- Leave theory when the position is new, or when the move is not in your file.\n- Do not play a memorised move if the position is different.\n- Check: is my king safe? Is a piece loose? What is the opponent threat?\n- Then play the principles: centre, development, safety.",
   "Handle surprises and traps\n- Stay calm. A surprise is only a move you did not expect.\n- Look for the reason behind the move: does it attack something or make a threat?\n- Do not grab a pawn if it opens your king.\n- If you fall into a trap, stay calm and play the best defence.",
   "Play against a prepared opponent\n- Vary your move order so the opponent cannot use one prepared line.\n- Know two lines for each opening: a main line and a safe line.\n- Do not play the same line in every game.\n- Check your opponent's games if you can. Pick a line they do not know.",
  ],
  'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O',
  [
   Q('How fast should you play the first moves you know?', 'Quickly, to save your time for the new position',
     ['Very slowly, one minute per move', 'Only after the queen is out', 'Never before move 10'],
     'Known moves need little time. Save your time for the moment the position is new.'),
   Q('When should you leave theory?', 'When the position is new or not in your file',
     ['Never', 'Only after move 30', 'When you are winning'],
     'Theory is a guide. A memorised move can be wrong if the position is different.'),
   Q('What is the first thing to do after an opponent surprise?', 'Stay calm and look for the idea and the threat behind the move',
     ['Resign', 'Play a random move fast', 'Trade the queen at once'],
     'A surprise is only a move you did not expect. Find its purpose first.'),
   Q('What is the best answer to a prepared opponent?', 'Vary your move order and know a safe second line',
     ['Play the same line every time', 'Copy the opponent move order', 'Avoid all theory'],
     'If you vary the move order, the opponent cannot use one prepared line.'),
   Q('What should you check before you leave your line?', 'King safety, loose pieces and the opponent threat',
     ['Only the clock', 'Only the material count', 'Only the name of the opening'],
     'These three questions keep you safe when the theory ends.'),
  ]),

L('T07', 'Building Your Repertoire', 'Opening training: repertoire',
  [
   "What a repertoire is\n- Your personal set of openings for White and for Black.\n- It covers every first move the opponent can play.\n- It fits your style: sharp or solid, open or closed.\n- It is small enough to remember and play well.",
   "Build the White repertoire\n- Pick one first move: 1.e4, 1.d4, 1.c4 or 1.Nf3.\n- If 1.e4: choose an answer to 1...e5, the Sicilian, the French, the Caro-Kann and the other replies.\n- If 1.d4: choose an answer to 1...d5, 1...Nf6 and the other replies.\n- Write one main line and one safe line per reply.",
   "Build the Black repertoire\n- Pick an answer to 1.e4 and an answer to 1.d4.\n- Add an answer to 1.c4 and 1.Nf3. Many lines then transpose to your 1.d4 or 1.e4 answers.\n- Use the catalog: each opening lesson shows the plans and the replies.\n- Keep the same pawn structures where you can. It makes memory easier.",
   "Keep it small and alive\n- Start with 1-2 openings per side. Add a new one only when the old one is solid.\n- Review the repertoire with spaced repetition.\n- Update only when a line is refuted or you meet it often.\n- Play your repertoire in real games: that is the true test.",
  ],
  'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6',
  [
   Q('What is an opening repertoire?', 'Your personal set of openings for White and Black that covers all replies',
     ['A list of all 82 openings', 'A book of every game ever played', 'A set of puzzles'],
     'A repertoire is small, personal and covers every first move the opponent can play.'),
   Q('If you play 1.e4 as White, which reply must you prepare for?', 'The Sicilian, the French, the Caro-Kann and 1...e5',
     ['Only 1...e5', 'Only 1...c5', 'Only 1...d5'],
     'Black has many answers to 1.e4. Your repertoire must cover all the common ones.'),
   Q('As Black, what must your repertoire answer?', '1.e4, 1.d4, 1.c4 and 1.Nf3',
     ['Only 1.e4', 'Only 1.d4', 'Only 1.e4 and 1.d4'],
     'White can start with several moves. Your Black set must cover them.'),
   Q('How large should a new repertoire be?', 'Small: one or two openings per side at first',
     ['As large as possible', 'All 82 entries at once', 'One opening for White and none for Black'],
     'A small repertoire is easy to remember and play well. Add more later.'),
   Q('When should you update your repertoire?', 'When a line is refuted or you meet it often',
     ['Every day', 'After every game', 'Never'],
     'Update for a real reason. Changing lines all the time weakens your memory.'),
  ]),

L('T08', 'How to Study Model Games', 'Opening training: model games',
  [
   "What a model game is\n- A full game that shows an opening and its plans in action.\n- The course gives three model lines per entry in Level 7.\n- More games are in databases: find games in your opening played by strong players.",
   "How to read a model game\n- First read the opening moves and say the plan of each side.\n- Find the moment the opening ends: centre taken, pieces developed, king safe.\n- Note the first move that leaves your file.\n- Ask: why did the winner choose this plan?",
   "Active study\n- Cover the moves after move 10 and guess the next move.\n- Compare your guess with the game. If it is different, find out why.\n- Write down one idea that you can use in your own games.\n- Play the game again on a board from memory.",
   "Use model games with your files\n- Compare the game with the main line in your file.\n- Add the new idea to your file if it fits your repertoire.\n- Do not memorise the whole game. Memorise the ideas and the key moves.\n- One game studied deeply is worth more than ten games watched quickly.",
  ],
  'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O d6',
  [
   Q('What does a model game show you?', 'An opening and its plans in a real game',
     ['Only the rules of chess', 'Only a list of moves with no ideas', 'Only endgame technique'],
     'A model game puts the opening ideas into a real game.'),
   Q('When does the opening end in a model game?', 'When the centre is taken, the pieces are developed and the king is safe',
     ['After move 3 always', 'When the queens are traded', 'When one side resigns'],
     'Use the opening goals to find the moment the middlegame starts.'),
   Q('How should you study the moves after move 10?', 'Cover them and guess the next move, then compare',
     ['Read them fast without thinking', 'Memorise every move', 'Skip them'],
     'Guessing makes you think like the player. Comparing shows what you missed.'),
   Q('What should you write down after a model game?', 'One idea you can use in your own games',
     ['The whole game word for word', 'Only the result', 'Nothing'],
     'One useful idea that you remember is better than a full game you forget.'),
   Q('Which is better?', 'One game studied deeply',
     ['Ten games watched quickly', 'No model games', 'Only engine moves'],
     'Deep study of one game teaches the plans. Fast watching teaches little.'),
  ]),
]

# Opening Training lessons keep only points and quizzes (no board practice).
for _l in LESSONS:
    _l['ex'] = []
